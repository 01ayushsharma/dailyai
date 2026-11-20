## Goal

Build a small car-park simulator from three kinds of class: vehicles that work out their own fee, spaces that hold a vehicle, and a car park that is made of spaces. You will use inheritance, polymorphism, composition, special methods and your own exception type, all in one short program.

## Scenario

Meera manages a small car park behind a market. It has a handful of numbered spaces. Cars, vans and motorbikes arrive and leave during the day. Each kind of vehicle pays a different hourly rate, and vans pay a flat extra charge for loading. At any moment Meera wants to print a clear status board, and when a vehicle leaves she wants its fee worked out automatically.

## Starter code

Save this as `car_park.py` in your `python-for-ai` folder. It defines the shapes of the classes and marks what is missing. It runs, but prints nothing yet.

```python
# car_park.py - starter for the car-park simulator
class ParkFullError(Exception):
    """Raised when no space is free."""


class Vehicle:
    hourly_rate = 0

    def __init__(self, plate):
        self.plate = plate

    def fee(self, hours):
        return 0  # TODO step 2: hours times the hourly rate

    def __str__(self):
        return f"{type(self).__name__} {self.plate}"


class Space:
    def __init__(self, number):
        self.number = number
        self.vehicle = None

    # TODO step 3: add is_free()


class CarPark:
    def __init__(self, space_count):
        self.spaces = [Space(number) for number in range(1, space_count + 1)]

    # TODO steps 4 to 6: park(), leave() and __str__()
```

## Steps

1. **Add the subclasses.** Below `Vehicle`, write `Car`, `Van` and `Motorbike`, each inheriting from `Vehicle`. Give them the class attribute `hourly_rate` set to 40, 60 and 15 rupees.
2. **Write `Vehicle.fee(hours)`** so it returns `hours` times `self.hourly_rate`. Then override `fee` in `Van` to add a flat 20 rupees for loading, using `super().fee(hours)` for the rest.
3. **Add `Space.is_free()`**, returning `True` when `self.vehicle` is `None`.
4. **Write `CarPark.park(vehicle)`.** It should raise `ValueError` if a vehicle with the same plate is already parked, otherwise put the vehicle in the first free space and return that space's number. If no space is free, raise `ParkFullError("car park is full")`.
5. **Write `CarPark.leave(plate, hours)`.** Find the space holding that plate (raise `ValueError` if there is none), empty the space and return the vehicle's fee for `hours`.
6. **Write `CarPark.__str__`.** Return a first line `Car park: X of N spaces free`, then one line per space: two spaces, the space number, a colon and either the vehicle (printed with its `__str__`) or the word `free`. Join the lines with `"\n"`.
7. **Add this test code** at the bottom of the file, and run it.

```python
park = CarPark(3)
for vehicle in [Car("KA01"), Van("KA02"), Motorbike("KA03")]:
    print("Parked", vehicle, "in space", park.park(vehicle))
print(park)
try:
    park.park(Car("KA04"))
except ParkFullError as error:
    print("Refused:", error)
print("Fee:", park.leave("KA02", 3))
print("Fee:", park.leave("KA01", 2))
print(park)
```

## Expected output

```text
Parked Car KA01 in space 1
Parked Van KA02 in space 2
Parked Motorbike KA03 in space 3
Car park: 0 of 3 spaces free
  1: Car KA01
  2: Van KA02
  3: Motorbike KA03
Refused: car park is full
Fee: 200
Fee: 80
Car park: 2 of 3 spaces free
  1: free
  2: free
  3: Motorbike KA03
```

The van pays 3 hours at 60 rupees plus 20 for loading, which is 200. The car pays 2 hours at 40 rupees, which is 80.

## Self-check

- [ ] `Car`, `Van` and `Motorbike` inherit from `Vehicle` and only `Van` overrides `fee`.
- [ ] The test loop calls `vehicle.fee` through `leave` without any `if` on the vehicle type (polymorphism).
- [ ] `CarPark` holds a list of `Space` objects, and each `Space` holds a vehicle or `None` (composition).
- [ ] `print(park)` uses your `__str__`, and a free space is shown as the word `free`.
- [ ] A full car park raises `ParkFullError`, and the test code catches it.
- [ ] After each vehicle leaves, its space shows as free and can be used again.

## Stretch goal

Give `CarPark` a `takings` attribute that starts at 0 and grows by each fee when a vehicle leaves. Add `__len__` that returns the number of vehicles currently parked. After the test code above, print `len(park)` and `park.takings`.

Expected result: `1` and `280`, because only the motorbike is still parked and the two fees were 200 and 80.
