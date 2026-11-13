## The brief

A hardware shop wants a tiny program that describes the computers it sells. A computer is not a kind of processor, and it is not a kind of memory chip - it is made of parts. You will build separate `CPU`, `RAM` and `Storage` classes and a `Computer` class that holds one of each, then print a specification sheet.

## What your program must do

1. Create `CPU` with `name` and `cores`, `RAM` with `gb`, and `Storage` with `gb` and `kind` (for example "SSD").
2. Give each part a `describe()` method that returns a short string.
3. Create `Computer` whose `__init__` receives the three part objects and stores them.
4. Give `Computer` a `spec()` method that returns all three descriptions on separate lines, then print it.

## Hints

- Pass the parts into `Computer.__init__` rather than creating them inside, so parts are easy to swap.
- `Computer.spec()` should call `self.cpu.describe()` and so on (delegation).
- Join lines with `"\n".join([...])`.
- Do not use inheritance anywhere in this project.

## Expected output

```text
CPU: Core-X 8 cores
RAM: 16 GB
Storage: 512 GB SSD
```

## Solution

```python
class CPU:
    def __init__(self, name, cores):
        self.name, self.cores = name, cores
    def describe(self):
        return f"CPU: {self.name} {self.cores} cores"

class RAM:
    def __init__(self, gb):
        self.gb = gb
    def describe(self):
        return f"RAM: {self.gb} GB"

class Storage:
    def __init__(self, gb, kind):
        self.gb, self.kind = gb, kind
    def describe(self):
        return f"Storage: {self.gb} GB {self.kind}"

class Computer:
    def __init__(self, cpu, ram, storage):
        self.cpu, self.ram, self.storage = cpu, ram, storage
    def spec(self):
        parts = [self.cpu, self.ram, self.storage]
        return "\n".join(p.describe() for p in parts)

office = Computer(CPU("Core-X", 8), RAM(16), Storage(512, "SSD"))
print(office.spec())
```

Walkthrough:

1. Each part class knows only about itself and how to describe itself.
2. `Computer` stores the three objects as attributes. This is the has-a relationship.
3. `spec()` asks each part for its description. The computer does not need to know how the text is built.
4. Because the parts are passed in, you can build another computer with `RAM(32)` without editing any class.

## Stretch goals

- Build a second computer with different RAM and storage and print both specs.
- Add a `price` to each part and a `total_price()` method on `Computer`.
- Add `__str__` to `Computer` so `print(office)` shows the spec.
