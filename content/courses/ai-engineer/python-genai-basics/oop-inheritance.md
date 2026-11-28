Often one kind of thing is a more specific version of another. A research agent is an agent; a writer agent is an agent. Inheritance lets a new class reuse everything from an existing one and add or change only what is different - like a child inheriting the family surname and adding their own talents.

## Parent and child classes

The class being reused is the **parent** (or base class). The new class is the **child** (or subclass). Put the parent in brackets after the child's name.

```python
class Agent:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        return f"I am {self.name}"

class ResearchAgent(Agent):
    pass

scout = ResearchAgent("Scout")
print(scout.introduce())
# I am Scout
```

`ResearchAgent` has no code of its own, yet it has `__init__` and `introduce`. Python looks for a method on the child first, then walks up to the parent. This is an **is-a** relationship: a ResearchAgent is an Agent.

## Overriding a method

A child can **override** a method by defining one with the same name.

```python
class WriterAgent(Agent):
    def introduce(self):
        return f"I am {self.name}, and I write drafts"

print(WriterAgent("Quill").introduce())
# I am Quill, and I write drafts
```

## Extending with `super()`

**`super()`** gives access to the parent class, so a child can add to the parent's work instead of replacing it. This is vital in `__init__`.

```python
class ResearchAgent(Agent):
    def __init__(self, name, topic):
        super().__init__(name)
        self.topic = topic

    def introduce(self):
        return f"{super().introduce()} and I research {self.topic}"

scout = ResearchAgent("Scout", "tokens")
print(scout.introduce())
# I am Scout and I research tokens
```

Step by step: `ResearchAgent("Scout", "tokens")` runs the child's `__init__`; `super().__init__(name)` runs the parent's, which sets `self.name`; then the child sets `self.topic`.

| Question | Answer |
| --- | --- |
| Is a ResearchAgent an Agent? | Yes, so it inherits Agent's methods |
| Is an Agent a ResearchAgent? | No, the parent has no `topic` |
| Which method runs if both define it? | The child's |

## Common mistakes

Forgetting `super().__init__()` means the parent's setup never runs:

```python
class BadAgent(Agent):
    def __init__(self, name, topic):
        self.topic = topic

BadAgent("Bob", "x").introduce()
# AttributeError: 'BadAgent' object has no attribute 'name'
```

Fix: call `super().__init__(name)` first. Do not use inheritance when the sentence "X is a Y" sounds wrong. Polymorphism and composition come in later lessons.

## Practice

Create `CoderAgent(Agent)` whose `introduce` returns the parent's text plus `" and I write code"`.

**Solution**

```python
class CoderAgent(Agent):
    def introduce(self):
        return super().introduce() + " and I write code"

print(CoderAgent("Dev").introduce())
# I am Dev and I write code
```

No `__init__` is needed, since the parent's is inherited; `super().introduce()` reuses the parent's text.

## Key takeaways

- `class Child(Parent):` inherits all attributes and methods.
- A child can override methods by reusing the name.
- `super()` calls the parent version, especially in `__init__`.
- Use inheritance only for true "is-a" relationships.
