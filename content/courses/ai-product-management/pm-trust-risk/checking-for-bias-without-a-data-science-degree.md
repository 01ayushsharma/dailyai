> **Before you start:** read "Responsible AI, as tickets rather than principles" first; this lesson is its fairness row done properly. Module 8 owns precision and recall; nothing here needs them. Pocketwise and its figures are **fictional and illustrative**.

## Why this matters

The current rules are right on 362 of the 500 hand-labelled transactions, 72.4 per cent. Split those 500 rows in two and the same table tells a different story. On the 62 rows that are Transfers to people or Income, the rules are right on 15, which is 24.2 per cent. On the other 438 rows they are right on 347, which is 79.2 per cent. One overall number, two populations, a gap of 55 points.

Now think about who has a month full of transfers and income lines: people paid by bank transfer rather than payroll, people who send money home every month, people like R2 with a business and a personal card in one list. The overall number describes nobody in particular. The slice describes them, and it is a spreadsheet away.

## The idea

A **bias check** is comparing the same evaluation result across groups and reading the gap, before you decide whether it is acceptable. A **slice** is the subset of evaluation rows that share one attribute: one category, one kind of user, one language. You do not need a fairness library or a statistics course to run one. You need the eval sheet, a column that says which group each row belongs to, and the discipline to choose the groups before you look at the results.

### Step one: choose the groups before you see the numbers

Groups chosen after the results are in tend to be the ones that make the result look acceptable. Write the list first, from three places.

- **Groups of input.** The eval sheet is already sliced by category, which is how the 55-point gap above was found. This is the cheapest slice and usually the first.
- **Groups of user the product already knows.** Salaried or self-employed, free or Plus, the language the app is set to, the city. Pocketwise may hold some of these; the 500 sample rows carry none of them yet.
- **Groups the product does not hold and must not guess.** Gender, religion, caste, disability. A model can still treat these groups differently through what it does see, and you cannot measure that without the attribute. Collecting it to run a check is a new use of personal data, which is a question for Shalini Iyer and for module 4's consent position, not something an analyst adds to a spreadsheet on a Friday. Write the group on the list anyway, with "not measurable today, and why".

### Step two: slice, and name the kind of number

The category split is a share of **sample rows**, not a share of users. The 55-point gap says that transfer and income lines are handled far worse than other lines. It does not yet say that any group of people is, because nobody has tagged the 500 rows with who the user was. That is a measurement you ask for, not a conclusion you are entitled to.

So the honest sentence today is: "transfer and income lines are right on 15 of 62 sample rows against 347 of the other 438, and we have not yet measured which users those lines belong to." The request to Tara follows directly: tag each of the 500 rows with the user's segment, then rerun the slice by segment.

### Step three: read the gap with three questions

- **Is the slice big enough to say anything?** Income has 20 rows. A gap on a slice that small can be noise, and the box below says how much.
- **Is the gap bigger than the labels are sure?** The two analysts agreed on 437 of 500 rows, 87.4 per cent, and 27 of their 63 disagreements were Groceries against Food and dining. A small gap between those two categories may be label disagreement rather than model behaviour. The Transfers gap is not of that kind; nothing in the disagreement figures comes close to it.
- **Which way does the error fall?** Of the 42 Transfers rows, 24 got nothing and 3 got a wrong category. That is mostly silence, not wrong answers, and silence and a confident wrong answer hurt a user differently. Write down which harm you are looking at.

> **For technical readers.** When a slice has zero successes, the "rule of three" gives a quick ceiling: with 0 right out of n, the true rate is below about 3 divided by n, at roughly 95 per cent confidence. Income at 0 of 20 means the true rate is very probably below 15 per cent - bad by any reading, so the finding stands. The same arithmetic warns the other way: on 20 rows, 15 right and 17 right are not distinguishable, so no one should sign a claim that two small slices are "at parity". The decision it changes is sample size: a slice you intend to defend needs enough rows before anyone quotes a gap on it.

### The three fixes a PM actually has

When a gap survives the three questions, the fixes available to you are product decisions, not modelling ones.

1. **Narrow the scope.** Take the group out of the model's remit and say so. Module 1 already argued that Income is a rules problem and that Transfers may be carved out of the model; a carved-out slice shows Uncategorised honestly instead of a guess.
2. **Fund the data.** Pay for more labelled rows of the weak slice so the next model has something to learn from. The free supply - user corrections - depends on the consent conditions module 4 left open, so this fix may wait on Shalini rather than on engineering.
3. **Gate and disclose.** Put the slice on the release checklist with its own floor, put it on the weekly dashboard, and say in the release note which groups the feature serves worse. A gap you publish and track is a known limit; a gap you know about and do not publish is a risk you have chosen to carry quietly.

Retraining harder on the overall number is not on the list. It is how the gap was produced.

### What good looks like / what bad looks like

| The moment | Bad | Good |
|---|---|---|
| Choosing groups | Slice by whatever columns the eval export happens to have | Write the groups first, including ones you cannot measure yet, then export |
| Reporting the category gap | "The model is biased against self-employed users" | "Transfer and income lines are right on 15 of 62 rows; we have not yet tagged which users they belong to" |
| A protected characteristic is not held | Infer gender from first names to run the check | List it as not measurable today, and take the question of collecting it to Shalini |
| A gap appears on 20 rows | Quote the percentage in the release note | Report the count, say the slice is small, and ask for rows before anyone defends a number |
| The gap is real | Retrain on the full set and hope it narrows | Carve the slice out, fund labels for it, or gate it with its own floor and disclose it |
| The next model arrives | Rerun the overall number only | Rerun every slice on the list, and show the gaps next to the last run |

Row three has the reasonable-looking bad answer. Inferring gender from names feels like diligence: it produces a number where there was none. It also creates a new and unconsented use of personal data, and the inference itself is a model with its own error pattern, so the check you ran is partly measuring your guesser. Listing the group as unmeasured is less satisfying and is the column you can defend to Shalini and to a user.

## Example

This fictional exchange is the review of the first slice, with Tara Mukhopadhyay, the data scientist.

> **You:** The split is stark. Fifteen of 62 on transfers and income against 347 of 438 everywhere else. I want to write that the feature is biased against self-employed users.
>
> **Tara Mukhopadhyay:** You can write that transfer lines are handled badly. You cannot write the second half.
>
> **You:** R2 is self-employed, and two financial lives in one list is the whole problem.
>
> **Tara:** One interview. The 500 rows have no user segment on them at all. For all this table knows, the transfer lines come from salaried people paying rent to a landlord.
>
> **You:** Then can you infer self-employed from the transaction pattern and slice by that?
>
> **Tara:** I can build you a guesser for self-employed, and then the bias check is measuring my guesser as much as the categoriser. Ask for the real field. Find out what the sign-up form actually records about work; if there is a salaried-or-not answer, join it to the 500 rows and I will have the slice in two days.
>
> **You:** And if the join shows the gap is mostly salaried users paying rent?
>
> **Tara:** Then the harm is rent going Uncategorised for everyone, which is still a finding, and a different fix.

You came in with a finding about people and left with a finding about transaction lines and a two-day measurement that would turn it into one about people, or not. Tara's refusal to build a proxy is what kept the check honest: the faster path would have produced a number that measured her model of users rather than your product's treatment of them.

## Common mistakes

- **Choosing the groups after seeing the results.** The slices that make a result look fine are always available. Write the group list into the ticket before the export.
- **Calling a gap between input categories a gap between people.** A share of sample rows becomes a statement about users only once the rows carry who the user was. Say which kind of number you have.
- **Inferring a sensitive attribute to run the check.** A guessed gender or religion is a new use of personal data and a second model with its own errors. Raise the measurement question with compliance instead.
- **Quoting percentages on tiny slices.** On 20 rows, a few rows either way swings the figure by ten points. Report counts, and get more rows before defending a gap or a parity.
- **Ignoring which way the error falls.** Twenty-four of 42 Transfers rows got nothing and 3 got a wrong category. Silence and a confident error are different harms with different fixes.
- **Retraining on the overall number to close a slice gap.** The overall number produced the gap. Narrow, fund data or gate and disclose.

## Try it

After the first slice, Dhruv Bhatia points at another row of the eval sheet: Health is right on 19 of 29 rows, 65.5 per cent, against 72.4 per cent overall. He says users with medical spending are being short-changed and wants the March launch held until it is fixed. Decide what you do with the Health row.

**Expected result:** you do not hold the launch on it, and you do not dismiss it either. The gap is 6.9 points on 29 rows; one or two rows either way moves it by several points, so the slice is too small to tell a real gap from noise, and nothing yet says which users those rows belong to. Put Health on the slice list with a request for more labelled Health rows, keep it on the dashboard, and revisit when there are enough rows to defend a number. The 55-point Transfers and Income gap is the one that changes the plan this month. If you reached "hold the launch", you have treated a small-slice wobble with the same weight as a gap eight times its size and spent the team's credibility on the wrong row. If you reached "Health is fine", you have claimed parity on 29 rows, which nobody can.

### The slice sheet

Fill this before each evaluation run is exported, then complete the right-hand side after.

```text
SLICE SHEET                                    <feature>, <eval run>, <date>
================================================================================
OVERALL          <right> of <rows>  =  <%>        sample: <what, when, by whom>
--------------------------------------------------------------------------------
GROUPS, CHOSEN BEFORE THE EXPORT
  input groups   <category / language / amount band>
  user groups    <segments the product already holds, and the field name>
  not held       <sensitive groups>  -> not measurable today because <...>
                                        raised with <compliance owner>, <date>
--------------------------------------------------------------------------------
PER SLICE        rows   right   wrong   nothing   gap to overall   big enough?
  <slice>        <n>    <n>     <n>     <n>       <points>         yes / no
--------------------------------------------------------------------------------
KIND OF NUMBER   share of sample rows / share of users     (say which)
LABEL NOISE      labellers agreed on <n> of <n>; largest confusion <pair, n>
--------------------------------------------------------------------------------
DECISION FOR EACH GAP THAT SURVIVES
  narrow / fund data / gate and disclose       owner <name>   due <date>
================================================================================
```

## Recap

- A bias check compares one evaluation result across groups chosen before the results are seen, and it is a spreadsheet job: the eval sheet, a group column and the discipline to list groups first.
- On Pocketwise, transfer and income lines are right on 15 of 62 sample rows against 347 of 438 for everything else, a 55-point gap - a finding about transaction lines, not yet about people, until the rows carry the user's segment.
- Read a gap with three questions: is the slice big enough, is the gap bigger than the labellers' own disagreement, and which way does the error fall.
- A PM's three fixes are to narrow the scope, fund the data or gate and disclose; never infer a sensitive attribute to run a check without taking it to compliance first.
- All Pocketwise figures are from the course's illustrative eval sheet.
