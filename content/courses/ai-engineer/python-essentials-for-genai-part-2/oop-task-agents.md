## The brief

You are prototyping a team of AI agents. Every agent has a name and can report a status, but each kind does its own work in its own way. Build one base `Agent` class holding the shared behaviour and two subclasses that override the work and use `super()` to keep the shared setup. No real AI calls are needed - each agent just returns text.

## What your program must do

1. Create an `Agent` base class with a `name`, a `describe()` method and a `work(task)` method returning `"<name> is working on: <task>"`.
2. Create `ResearchAgent(Agent)` that also takes `sources` (a number) and overrides `work` to mention how many sources it checks.
3. Create `WriterAgent(Agent)` that takes a `tone` and overrides `work` to mention the tone.
4. Use `super().__init__` in each subclass.
5. Put one of each agent in a list and loop over it printing `work("AI basics")`.

## Hints

- Subclass syntax is `class ResearchAgent(Agent):`.
- Call `super().__init__(name)` before setting extra attributes.
- Overridden methods can still call `super().work(task)` to reuse the base text.
- A for loop works on any list of agents, whatever their class.

## Expected output

```text
Agent Base (general helper)
Agent Scout (researcher, 5 sources)
Base is working on: AI basics
Scout is working on: AI basics - checking 5 sources
Quill is working on: AI basics - in a friendly tone
```

## Solution

```python
class Agent:
    def __init__(self, name):
        self.name = name

    def describe(self):
        return f"Agent {self.name} (general helper)"

    def work(self, task):
        return f"{self.name} is working on: {task}"

class ResearchAgent(Agent):
    def __init__(self, name, sources):
        super().__init__(name)
        self.sources = sources

    def describe(self):
        return f"Agent {self.name} (researcher, {self.sources} sources)"

    def work(self, task):
        return f"{super().work(task)} - checking {self.sources} sources"

class WriterAgent(Agent):
    def __init__(self, name, tone):
        super().__init__(name)
        self.tone = tone

    def work(self, task):
        return f"{super().work(task)} - in a {self.tone} tone"

print(Agent("Base").describe())
print(ResearchAgent("Scout", 5).describe())

team = [Agent("Base"), ResearchAgent("Scout", 5), WriterAgent("Quill", "friendly")]
for agent in team:
    print(agent.work("AI basics"))
```

Walkthrough:

1. `Agent` holds what every agent shares: a name, `describe` and `work`.
2. `ResearchAgent` calls `super().__init__(name)` so the parent stores the name, then adds `sources`.
3. Its `work` reuses the parent's sentence through `super().work(task)` and appends extra text.
4. `WriterAgent` overrides only `work` and inherits `describe` unchanged.
5. The loop calls `work` on three different classes; each uses its own version.

## Stretch goals

- Add a `CoderAgent` subclass with a `language` attribute.
- Add a class variable on `Agent` counting how many agents exist.
- Give `Agent` a `memory` list and make `work` append each task to it.
