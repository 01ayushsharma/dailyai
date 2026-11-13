Abstraction means showing what something does while hiding how it does it. A power socket is the classic example: every plug fits the same socket, and you never think about the power station behind it. In Python we build this kind of socket with abstract base classes.

## The idea: a contract

Imagine a company rule: "every provider class must have a `generate` method". A parent class can state that contract, and Python can refuse to create any child class that breaks it. The tool lives in the `abc` module (abstract base classes):

```python
from abc import ABC, abstractmethod

class BaseLLM(ABC):
    @abstractmethod
    def generate(self, prompt):
        pass

class EchoLLM(BaseLLM):
    def generate(self, prompt):
        return f"echo: {prompt}"

print(EchoLLM().generate("hi"))  # echo: hi
```

Step by step:

1. `BaseLLM(ABC)` marks the class as an abstract base class.
2. `@abstractmethod` says "children must write this method".
3. `EchoLLM` supplies `generate`, so Python allows `EchoLLM()`.
4. The method runs and returns `echo: hi`.

## What happens if you break the contract

```python
from abc import ABC, abstractmethod

class BaseLLM(ABC):
    @abstractmethod
    def generate(self, prompt):
        pass
class LazyLLM(BaseLLM):
    pass

LazyLLM()
# TypeError: Can't instantiate abstract class LazyLLM with abstract method generate
```

This is helpful: the error appears the moment you build the object, not later in a long run. `BaseLLM()` itself fails the same way, because the blueprint is not meant to be used directly. Once the child defines `generate`, the error disappears. With two missing methods, the message lists both.

An abstract class may also hold normal methods that children inherit for free, such as a `shout` method that calls `self.generate(prompt).upper()`.

## ABC versus duck typing

| | Duck typing | Abstract base class |
|---|---|---|
| Rule | Just use the same method names | Declared with `@abstractmethod` |
| Checked when | The method is called | The object is created |
| Missing method gives | `AttributeError` | `TypeError` at creation |
| Best for | Small, quick programs | Shared blueprints in bigger projects |

## Common mistakes

- **Forgetting an abstract method in the child.** You see the `TypeError: Can't instantiate abstract class ...` message above. Add the missing method.
- **Forgetting `ABC`.** Without `(ABC)`, `@abstractmethod` is silently ignored and nothing is enforced.
- **Misspelling the method name** in the child (`generat`). Python still sees `generate` as missing and gives the same TypeError.
- **Forgetting the import.** You get `NameError: name 'ABC' is not defined`.

## Practice

Create an abstract class `Shape` with an abstract method `area`. Add a `Rectangle` child, then print the area of a 4 by 5 rectangle.

**Solution**

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass
class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    def area(self):
        return self.width * self.height

print(Rectangle(4, 5).area())  # 20
```

`Rectangle` fulfils the contract by defining `area`, so Python lets you create it.

## Key takeaways

- An abstract base class is a blueprint that cannot be used directly.
- `@abstractmethod` forces children to write that method.
- Missing methods cause a `TypeError` as soon as you create the object.
- Abstraction lets code depend on the contract (`BaseLLM`), not on one provider.
