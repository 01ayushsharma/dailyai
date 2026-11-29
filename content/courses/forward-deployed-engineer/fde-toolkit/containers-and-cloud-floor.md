> **Deep dive.** Optional, and advanced. You should have read the three lessons before it. This is **not** a container tutorial - it is the depth at which a client's architect will question you, and the answers you need ready. If you have never run `docker build`, do that first; it takes an afternoon and this lesson assumes it. All Kestrel Water material is **fictional**.

## Why this matters

Somewhere around week six at Kestrel Water you will be in a room with an architect you have not met, who has thirty minutes, who did not ask for this project, and whose job is to decide whether your thing is allowed to run on their estate.

They will not ask you to explain containers. They will ask four questions that sound operational and are actually about risk, and your answers decide whether the deployment happens in week eleven or does not happen at all. A forward deployed engineer does not need to build platforms; you need to answer those four questions without hedging, and to say clearly which parts are the client's decision rather than yours. This lesson is that depth and no more - module 6, which is shared, covers running the thing once it is there.

## The idea

### The three words, said properly

An **image** is a filesystem plus the metadata to start one process: your Python, your pinned dependencies, your code, and a command. It is immutable, it is content-addressed, and the useful consequence is that an image digest - `sha256:...` - names exactly one artefact forever, while a tag like `0.4.0` or `latest` is a label somebody can move.

A **registry** is where images are stored and who is allowed to pull or push them. On a client engagement this is almost never your registry. It is theirs, or a mirror of a public one, and the interesting question is who can push to the repository your production deployment pulls from.

A **runtime** is whatever starts the container: their virtual machine with a container engine on it, their Kubernetes cluster, their cloud provider's managed container service. What varies between them is not much about your image and a great deal about who operates it at three in the morning.

### The four questions, and the answers that work

**1. "Where does the image come from, and who can push to it?"**

They are asking about supply chain. The answer they want: a named base image from their approved source, pinned **by digest not by tag**; dependencies pinned to exact versions; a build that runs in their pipeline rather than on your laptop; and a list of who has push rights to that repository. If your honest answer is "I built it on my machine and pushed it", say so and offer to move it - a normal week-six finding, not a failure. The follow-up is usually scanning and a software bill of materials, and the right response is to ask what their standard is rather than propose one.

**2. "What does it talk to, in which direction, and through which proxy?"**

They are asking about network exposure. Have ready: the list of outbound destinations, each with a reason; whether anything inbound comes from outside their network (for Waterline Assist in week six, nothing does); and the fact that outbound traffic goes through their proxy, honouring `HTTPS_PROXY`, so it can be logged and allow-listed by them. The sentence that lands: *"everything it reaches is on a list you control, and you can see the list."*

**3. "What does it run as, and can it write to disk?"**

They are asking about blast radius. Non-root user, read-only root filesystem where possible, one writable path if it genuinely needs one, no capabilities beyond the default. And the detail that gets checked: **no secret is baked into the image**. Build arguments and environment variables set at build time are visible in image layers and in metadata to anyone who can pull the image. Secrets arrive at run time, from their secret store, into the process environment - which is exactly the shape `waterline.config` already assumes.

**4. "How is it updated, and how is it rolled back?"**

They are asking about change. The answers: deployment is to every instance or none; a release is complete only when every instance reports the same digest; rollback is deploying the previous digest, which still exists because digests are immutable; and the check that proves it is a script their team can run without you. The next lesson in this module is a public case about exactly this question, and it is worth reading before you answer it in a real room.

There is a fifth question nobody asks and everybody wants answered: *"what do I do at three in the morning when it is broken and you have gone home?"* Have a health endpoint that says what is running, a log line per request, a documented restart, and a named owner who is not you.

<figure class="diagram">
<svg viewBox="0 0 760 212" role="img" aria-labelledby="cc-t cc-d">
<title id="cc-t">Image, registry, runtime, and the question attached to each</title><desc id="cc-d">A build in the client's pipeline produces an image pinned to a base image by digest. The image is pushed to the client's registry, where push rights are the control. The runtime pulls it by digest onto several instances. Four questions attach to the chain: who can push, what it talks to and through which proxy, what it runs as and whether it can write, and how it is updated and rolled back. A release is complete only when every instance reports the same digest.</desc>
<text class="d-label" x="20" y="18">WHAT THE ARCHITECT IS ACTUALLY ASKING AT EACH STEP</text>
<rect class="d-box" x="20" y="34" width="168" height="52" rx="8"/><text class="d-txt" x="104" y="56">build, in their pipeline</text><text class="d-sub" x="104" y="73">base image by digest</text>
<rect class="d-box alt" x="212" y="34" width="168" height="52" rx="8"/><text class="d-txt" x="296" y="56">their registry</text><text class="d-sub" x="296" y="73">who can push?</text>
<rect class="d-box good" x="404" y="34" width="168" height="52" rx="8"/><text class="d-txt" x="488" y="56">runtime</text><text class="d-sub" x="488" y="73">non-root, read-only</text>
<rect class="d-box" x="596" y="34" width="144" height="52" rx="8"/><text class="d-txt" x="668" y="56">N instances</text><text class="d-sub" x="668" y="73">one digest, or none</text>
<path class="d-line" d="M188 60H210"/><path class="d-line" d="M380 60H402"/><path class="d-line" d="M572 60H594"/>
<rect class="d-box warn" x="20" y="106" width="360" height="40" rx="8"/><text class="d-txt" x="200" y="131">no secret is ever built into a layer</text>
<rect class="d-box warn" x="396" y="106" width="344" height="40" rx="8"/><text class="d-txt" x="568" y="131">outbound only, through their proxy, on their allow list</text>
<rect class="d-box alt" x="20" y="162" width="720" height="38" rx="8"/><text class="d-txt" x="380" y="186">rollback is redeploying the previous digest - which is why tags are not enough</text>
</svg>
</figure>

### What you do not need to become

You are not their platform team. You do not need to write Helm charts, design a cluster, choose their cloud or run a service mesh. Offering to is how a twelve-week engagement becomes a six-month one in which nobody fixed the contact backlog.

What you do need is to make your thing *easy to host*: one process, one port, configuration from the environment, no local state that matters, a health endpoint, and a clean shutdown. Then where it runs becomes their decision, which is exactly where it belongs. Two of those decisions will come back to you with legal attached - where the data physically sits, and whether customer text may leave their network to reach a model provider - and on both the only correct move is to describe the options precisely and **check with the client's legal team** before anything is agreed.

## Example

The image definition, then the check that matters. The `Dockerfile` is shown for reference and is not run here; the Python below is, and it is the script you leave with their operations team.

```dockerfile
# Reference only - this course runs nothing in a container.
# Pin the base image by digest, not by tag: a tag can be moved, a digest cannot.
FROM python:3.11-slim@sha256:<digest-from-your-client-s-approved-source>

RUN useradd --create-home --uid 10001 waterline
WORKDIR /app

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY waterline/ ./waterline/

USER waterline
EXPOSE 8080
ENV WATERLINE_ENV=prod
# No key, no credential and no client data is ever built into an image layer.
CMD ["python", "-m", "uvicorn", "waterline.api:create_app", "--factory", \
     "--host", "0.0.0.0", "--port", "8080"]
```

```python
"""A release check you can hand to the client's operations team: every instance
reports the same build, or the release is not finished. Python 3.11, stdlib
only. The health payloads are fictional and are passed in, so this runs offline."""
from collections import Counter

EXPECTED_DIGEST = "sha256:9f2c1b7e4a0d5c83"
EXPECTED_ENV = "prod"

# What four instances of Waterline Assist answered on /health during a release.
# In the real script these come from one HTTP GET per instance; the shape is
# the same, which is why the checking is a pure function you can test.
FLEET = [
    {"instance": "wl-prod-1", "status": "ok", "env": "prod", "image": EXPECTED_DIGEST,
     "version": "0.4.0"},
    {"instance": "wl-prod-2", "status": "ok", "env": "prod", "image": EXPECTED_DIGEST,
     "version": "0.4.0"},
    {"instance": "wl-prod-3", "status": "ok", "env": "prod",
     "image": "sha256:41ee0a9d6b2f7c15", "version": "0.3.2"},
    {"instance": "wl-prod-4", "status": "ok", "env": "prod", "image": EXPECTED_DIGEST,
     "version": "0.4.0"},
]


def check_release(fleet, *, digest: str, env: str, expected_instances: int) -> list[str]:
    """Return every reason this release is not finished. An empty list is a pass."""
    problems = []
    if len(fleet) != expected_instances:
        problems.append(
            f"expected {expected_instances} instances, {len(fleet)} answered - "
            "an instance that does not answer is not an instance that is fine")
    for node in fleet:
        if node["status"] != "ok":
            problems.append(f"{node['instance']}: status {node['status']}")
        if node["env"] != env:
            problems.append(f"{node['instance']}: env {node['env']}, expected {env}")
        if node["image"] != digest:
            problems.append(
                f"{node['instance']}: running {node['image']} ({node['version']}), "
                f"expected {digest}")
    spread = Counter(node["image"] for node in fleet)
    if len(spread) > 1:
        problems.append("the fleet is running more than one image: " + ", ".join(
            f"{img} on {n}" for img, n in spread.most_common()))
    return problems


problems = check_release(FLEET, digest=EXPECTED_DIGEST, env=EXPECTED_ENV,
                         expected_instances=4)
print(f"release check: {len(problems)} problem(s)")
for line in problems:
    print(" -", line)
print("verdict:", "ROLL BACK" if problems else "complete")

# The same function on a fleet where the deployment really did reach everything.
healthy = [dict(node, image=EXPECTED_DIGEST, version="0.4.0") for node in FLEET]
print("after redeploying the third instance:",
      check_release(healthy, digest=EXPECTED_DIGEST, env=EXPECTED_ENV,
                    expected_instances=4) or "complete")
```

Output:

```text
release check: 2 problem(s)
 - wl-prod-3: running sha256:41ee0a9d6b2f7c15 (0.3.2), expected sha256:9f2c1b7e4a0d5c83
 - the fleet is running more than one image: sha256:9f2c1b7e4a0d5c83 on 3, sha256:41ee0a9d6b2f7c15 on 1
verdict: ROLL BACK
after redeploying the third instance: complete
```

The instance-count check is the one people leave out, and it is the one that matters. An instance that does not answer `/health` is not an instance that is fine; it is an instance running something you cannot name.

## Common mistakes

- **Pinning the base image by tag.** Tags move. Two builds a month apart from the same `Dockerfile` can produce different software, which makes "what was running?" unanswerable.
- **Building secrets into the image.** Build arguments and build-time environment variables are readable by anyone who can pull the image. Secrets arrive at run time.
- **Running as root because it was faster.** It is the first thing a reviewer checks and the cheapest finding you will ever close.
- **Treating a partial deployment as a deployment.** Every instance on the same digest, or roll back. The next lesson is what this costs when it goes wrong.
- **Rolling back by rebuilding.** Rebuilding gives you a new artefact. Redeploy the previous digest, which still exists.
- **Offering to design their platform.** You will not finish, and it was not the problem you were brought in to solve.
- **Agreeing to a data location or a provider in the room.** Describe the options, then take residency and customer-data questions to the client's legal team before anybody commits.

## Try it

Write the four answers for Waterline Assist as it stands after this module's Build: image provenance, outbound traffic, runtime identity, and update and rollback. Four short paragraphs, no hedging, and mark every point where the honest answer today is "not yet".

**Expected result:** at this stage most of them *are* "not yet", and that is the right answer - there is no image, no registry and no deployment, because week two is a package on a laptop. What should already be true is the shape: configuration comes from the environment, no object holds a credential so nothing can be baked into a layer, there is a `/health` endpoint, nothing inbound comes from outside, and the only outbound destination is a model provider you have not yet enabled. If you wrote an answer you could not evidence, mark it; that is the one the architect will pick.

## Recap

- An image is an immutable artefact named by digest; a tag is a label somebody can move. A registry is theirs, and push rights are the control. A runtime is their choice, and their 3am problem.
- The four questions are provenance and push rights, outbound traffic and the proxy, runtime identity and writability, and update and rollback. Have the answers ready and say "not yet" where that is true.
- No secret is ever built into an image layer; secrets arrive at run time from their store into the process environment.
- A release is complete only when every instance reports the same digest, and an instance that does not answer is not an instance that is fine.
- Make your thing easy to host - one process, one port, environment configuration, no local state, a health endpoint - and leave hosting, residency and provider decisions to the client, with legal involved.
