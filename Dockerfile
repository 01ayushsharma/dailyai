FROM node:22-slim
ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server ./server
COPY public ./public
COPY content ./content
COPY scripts ./scripts

# SQLite database and backups live on volumes so they survive container replacement.
RUN mkdir -p /app/data /app/backups && chown -R node:node /app
USER node
VOLUME ["/app/data", "/app/backups"]

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# SIGTERM from `docker stop` triggers a graceful shutdown (see server/index.js).
CMD ["node", "--disable-warning=ExperimentalWarning", "server/index.js"]
