Inheritance is not the only way to connect classes. Often a better question is: does one thing belong inside another? A car is not a kind of engine - it has an engine. This "has-a" link is called composition, and it is how most AI agents are built.

## The idea: car parts

A car object holds an engine object. Each part does its own job and the car coordinates them. If you want a stronger engine, you swap that one part and leave the rest alone.

```python
class Engine:
    def start(self):
        return "Engine running"
class Car:
    def __init__(self):
        self.engine = Engine()
    def drive(self):
        return self.engine.start() + ", car moving"

print(Car().drive())  # Engine running, car moving
```

Step by step:

1. `Car()` runs `__init__`, which creates an `Engine` and stores it in `self.engine`.
2. `drive()` asks that engine to `start()`.
3. The result is joined with `", car moving"` and printed.

Forwarding work to a part is called delegation.

## Is-a versus has-a

| | Inheritance | Composition |
|---|---|---|
| Relationship | is-a | has-a |
| Example | `Dog` is an `Animal` | `Car` has an `Engine` |
| Code | `class Dog(Animal)` | `self.engine = Engine()` |
| Flexibility | Fixed when you write the class | Parts can be swapped |
| Risk | Deep family trees get tangled | A little more forwarding code |

Quick test: "A dog is an animal" sounds right, so inherit. "A car is an engine" sounds wrong, so use composition.

## Composition in an AI agent

```python
class Memory:
    def __init__(self):
        self.notes = []
class LLM:
    def reply(self, text):
        return f"Reply to: {text}"
class Agent:
    def __init__(self, llm):
        self.memory = Memory()
        self.llm = llm
    def chat(self, text):
        self.memory.notes.append(text)
        return self.llm.reply(text)

agent = Agent(LLM())
print(agent.chat("Hi"))     # Reply to: Hi
print(agent.memory.notes)   # ['Hi']
```

The `Agent` has a memory and has an LLM. Because the LLM is passed in, you can hand over any class with a `reply` method, such as a local model, without changing `Agent`. Writing `class Agent(LLM, Memory)` instead would lock it to those exact classes.

## Common mistakes

- **Using inheritance for a has-a link.** `class Car(Engine)` makes a car "be" an engine and gives it confusing methods like `start`.
- **Forgetting to create the part:**

```python
class Car:
    def drive(self):
        return self.engine.start()

Car().drive()
# AttributeError: 'Car' object has no attribute 'engine'
```

Fix it by creating the part in `__init__`.

## Practice

Create a `Battery` class with a `level` of 100 and a `Phone` class that holds a `Battery`. Give `Phone` a `status()` method that returns `Battery at 100%`.

**Solution**

```python
class Battery:
    def __init__(self):
        self.level = 100
class Phone:
    def __init__(self):
        self.battery = Battery()
    def status(self):
        return f"Battery at {self.battery.level}%"

print(Phone().status())  # Battery at 100%
```

`Phone` has a `Battery`, so it stores it as an attribute and reads from it.

## Key takeaways

- Composition means an object holds other objects as parts (has-a).
- Inheritance means a class is a more specific version of another (is-a).
- Prefer composition when parts may change or the link is not truly "is-a".
- Agents are naturally composed from an LLM, a memory and tools.
