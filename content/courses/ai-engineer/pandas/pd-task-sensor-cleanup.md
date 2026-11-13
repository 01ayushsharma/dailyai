## The brief

A small IoT system logs temperature and humidity from two sensors every hour. The log is messy: some readings are blank, and one temperature was recorded as `-999`, the code the hardware uses for "sensor failed". Before anyone can chart this data, you need to clean it and report what you changed.

```python
import numpy as np
import pandas as pd

readings = pd.DataFrame({
    "sensor": ["A1", "A1", "A1", "A1", "B2", "B2", "B2", "B2"],
    "time": pd.to_datetime(["2025-01-01 00:00", "2025-01-01 01:00",
                            "2025-01-01 02:00", "2025-01-01 03:00"] * 2),
    "temp_c": [20.5, np.nan, 21.1, 21.4, 19.8, 19.9, -999, 20.3],
    "humidity": [41, 40, np.nan, 43, np.nan, np.nan, 52, 51],
})
```

## What your program must do

1. Count the missing values in each column before you clean anything.
2. Turn the `-999` code into a real missing value, then count the missing values in `temp_c` again.
3. Fill the missing temperatures by interpolating between neighbouring readings, separately for each sensor.
4. Fill the missing humidity values from the nearest reading of the same sensor, forwards first, then backwards.
5. Print how many missing values remain (it should be 0) and the cleaned table.

## Hints

- `-999` is not NaN, so `isna()` does not see it. Use `replace(-999, np.nan)` first.
- `groupby("sensor")[column].transform(...)` applies a fill to each sensor separately and keeps the original row order.
- `interpolate()` draws a straight line between the known values on either side of a gap.
- A gap at the very start of a sensor's data has nothing before it, so `ffill()` cannot fill it. Follow it with `bfill()`.

## Expected output

```text
Missing before:
sensor      0
time        0
temp_c      1
humidity    3
Missing in temp_c after replacing -999: 2
Missing after: 0
  sensor                time  temp_c  humidity
0     A1 2025-01-01 00:00:00    20.5      41.0
1     A1 2025-01-01 01:00:00    20.8      40.0
2     A1 2025-01-01 02:00:00    21.1      40.0
3     A1 2025-01-01 03:00:00    21.4      43.0
4     B2 2025-01-01 00:00:00    19.8      52.0
5     B2 2025-01-01 01:00:00    19.9      52.0
6     B2 2025-01-01 02:00:00    20.1      52.0
7     B2 2025-01-01 03:00:00    20.3      51.0
```

## Solution

```python
before = readings.isna().sum()
readings["temp_c"] = readings["temp_c"].replace(-999, np.nan)
print("Missing before:")
print(before.to_string())
print("Missing in temp_c after replacing -999:", readings["temp_c"].isna().sum())

readings["temp_c"] = readings.groupby("sensor")["temp_c"].transform(lambda s: s.interpolate())
readings["humidity"] = readings.groupby("sensor")["humidity"].transform(lambda s: s.ffill().bfill())

print("Missing after:", int(readings.isna().sum().sum()))
print(readings)
```

Step by step:

1. `before` is saved first, so the report shows the state of the raw data. It finds only one missing temperature, because the `-999` still looks like a real number.
2. `replace(-999, np.nan)` converts the failure code into a genuine missing value. The temperature count rises from 1 to 2, which is the lesson of this project: always look for sentinel values, because `isna()` cannot.
3. Grouping by sensor matters. Without it, the gap in sensor A1's data could be filled using a reading from B2.
4. Sensor A1's missing temperature sits between 20.5 and 21.1, so interpolation gives 20.8. Sensor B2's lies between 19.9 and 20.3, which gives 20.1.
5. For humidity, `ffill()` copies the last known reading forwards, so A1's gap takes 40. B2's first two readings have nothing before them, so `ffill()` leaves them empty and `bfill()` fills them with the next known value, 52.
6. The final count is 0, so every gap is filled, and the table shows no `NaN`.

## Stretch goals

- Add a column called `was_filled` that is `True` for every row that had a missing temperature or humidity before cleaning, so analysts can tell real readings from filled ones.
- Compare `interpolate()` with `ffill()` for the temperature column. Which one looks more believable for a temperature that changes smoothly?
- Add a third sensor whose readings are all missing, and decide what your program should do with it instead of filling it.
