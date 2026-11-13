Polymorphism is a long word for a simple idea: the same instruction works on different objects, and each object responds in its own way. In GenAI work this is how one line of code can talk to OpenAI, Anthropic or a local model.

## The idea: one remote, many devices

Think of a universal remote. The "power" button is always the same, but a TV, a speaker and a fan each switch on differently. You just press the button. In Python, the "button" is a method name. If several classes have a method with the same name, your code can call it without caring which class it is dealing with.

## Overriding an inherited method

```python
class Animal:
    def speak(self):
        return "..."
class Cow(Animal):
    def speak(self):
        return "Moo"
class Fish(Animal):
    pass

for a in [Cow(), Fish()]:
    print(a.speak())
# Moo
# ...
```

On each pass of the loop, Python looks for `speak` in a fixed order called the method resolution order (MRO):

| Object | Looks in 1st | Looks in 2nd | Result |
|---|---|---|---|
| `Cow()` | `Cow` - found | | `Moo` |
| `Fish()` | `Fish` - not found | `Animal` - found | `...` |

You can see the order with `print(Fish.__mro__)`: `Fish`, then `Animal`, then `object`. The loop never checks the type. If you delete `speak` from `Cow`, it prints `...` instead, because Python moves on to `Animal`. Adding `super().speak()` inside `Cow.speak` reuses the parent's answer.

## Duck typing and AI providers

Classes do not even need a shared parent. If it has the method, it works. This is called duck typing.

```python
class OpenAIModel:
    def generate(self, prompt):
        return f"[openai] reply to: {prompt}"
class LocalModel:
    def generate(self, prompt):
        return f"[local] reply to: {prompt}"

def ask(model, prompt):
    return model.generate(prompt)

print(ask(OpenAIModel(), "Hi"))  # [openai] reply to: Hi
print(ask(LocalModel(), "Hi"))   # [local] reply to: Hi
```

Swapping providers means changing one object, not rewriting your program.

## Common mistakes

- **Different method names.** If one class uses `speak` and another uses `talk`, the shared loop breaks.
- **Missing method.** Calling a method an object does not have fails:

```python
class Robot:
    pass

Robot().speak()
# AttributeError: 'Robot' object has no attribute 'speak'
```

Fix it by adding `speak` to `Robot`.

## Practice

Create `Square` (side 3) and `Circle` (radius 2) classes that each have an `area()` method, then print the areas of a mixed list. Use 3.14 for pi.

**Solution**

```python
class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2
class Circle:
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return 3.14 * self.radius ** 2

for shape in [Square(3), Circle(2)]:
    print(shape.area())
# 9
# 12.56
```

One shared method name means one loop handles both.

## Key takeaways

- Polymorphism means one method name, many behaviours.
- Python finds the method by searching the class, then its parents (the MRO).
- A child overrides a parent method by defining one with the same name.
- Duck typing: if an object has the method, you can call it.
