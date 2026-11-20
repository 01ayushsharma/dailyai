Interviewers for Python and AI roles often check that you can model a small problem with classes, and that you understand a few Python-specific details. Say each answer aloud in under a minute, then use the practice mode to turn these questions into flashcards.

**Q1. What is the difference between a class and an object?**

A class is a blueprint that describes what attributes and methods a kind of thing has. An object, also called an instance, is one actual thing built from that blueprint. You can make many objects from one class, and each keeps its own attribute values. For example, `Plant` is a class and `fern = Plant("Fern", 3)` is an object.

**Q2. What does `self` mean, and why is it the first parameter?**

`self` is the name, by convention, for the object that a method was called on. When you write `fern.water()`, Python passes `fern` in as the first argument automatically. That is how the method knows which object's data to read and change. Because it is a normal parameter, you write it in the definition but never in the call.

**Q3. What does `__init__` do?**

It is the constructor method that Python runs right after creating an object, with the arguments you passed to the class. It sets up the starting attributes with lines such as `self.name = name`. It should not return a value. If a subclass defines its own `__init__`, it usually calls `super().__init__(...)` so the parent still sets up its part.

**Q4. What is the difference between a class attribute and an instance attribute?**

An instance attribute is set through `self` and belongs to one object. A class attribute is written in the class body and is shared by all instances unless an instance sets its own value with the same name. A common bug is a list defined in the class body, which every object then shares. Per-object lists belong in `__init__`.

**Q5. When would you use `@classmethod` or `@staticmethod`?**

A class method receives the class as `cls` and is useful for alternative constructors, such as `Plant.from_text("Fern:3")`. Using `cls(...)` also makes it work correctly for subclasses. A static method receives neither the object nor the class, so it is just a helper that sits in the class for organisation. If a static method does not relate to the class, a plain function is usually clearer.

**Q6. How does inheritance work, and what does `super()` do?**

A subclass lists a parent in brackets and gets the parent's attributes and methods. It can override a method by defining one with the same name. `super()` gives access to the parent, so a subclass can reuse the parent's version, for example `super().__init__(name, price)`. Inheritance should model an "is-a" relationship, such as a van being a vehicle.

**Q7. What is polymorphism, and what is duck typing?**

Polymorphism means different objects respond to the same method name in their own way, so code can call `notice.send(message)` without checking the type. Duck typing is Python's version: an object only needs to have the method, and it does not need a common parent. It keeps calling code simple and makes adding a new kind a matter of writing one new class. The downside is that a missing method only fails when the call runs, unless an abstract class or a test catches it first.

**Q8. What is an abstract base class and why use one?**

It is a class that inherits from `ABC` and marks some methods with `@abstractmethod`, so subclasses must implement them. Python refuses to create an object from a class that still has abstract methods, so a forgotten method fails when the object is created. It states a contract in one place and can also hold shared methods that call the abstract ones. I would use it when several subclasses must follow the same interface.

**Q9. When do you choose composition over inheritance?**

I use inheritance when I can say "a B is an A" and a B works anywhere an A is expected. I use composition when I would say "a B has an A", where one object holds another and delegates to it. Composition keeps the classes independent and lets me swap a part, such as a different heater in a kettle. If I am unsure, I choose composition, because it is easier to change later.

**Q10. What do `__str__`, `__repr__` and `__eq__` control?**

`__str__` is the readable text used by `print` and f-strings. `__repr__` is the unambiguous text for developers, shown in lists and the debugger, and it should ideally look like the code that rebuilds the object. `__eq__` decides what `==` means, and without it Python compares identity, so two separate objects with the same data are not equal. After defining `__eq__`, an object is no longer hashable by default, so it cannot be a dictionary key unless you also handle `__hash__`.

**Q11. When would you use a dataclass, and when a plain class?**

A dataclass suits records that mostly hold data, because `@dataclass` writes `__init__`, `__repr__` and `__eq__` from a list of typed fields. It also supports defaults, ordering and `frozen=True` for read-only objects. I use a plain class when the object has real behaviour and rules, such as validation that must hold. A list default needs `field(default_factory=list)`, or Python raises an error.

**Q12. How do properties help protect an attribute in Python?**

Python has no true private attributes, so the convention is a leading underscore, such as `_celsius`, meaning "internal". A property gives callers a normal-looking attribute while running code on read or write, so a setter can validate values. It also lets you start with a plain attribute and add rules later without changing callers. The protection is by convention, because code can still write to `_celsius` directly.
