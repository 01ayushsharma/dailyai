// An Error carrying the HTTP status that the error handler in app.js answers with (4xx messages are shown to users).
const fail = (status, message) => Object.assign(new Error(message), { status });

module.exports = { fail };
