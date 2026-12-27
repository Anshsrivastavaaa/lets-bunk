# Bunk Karo

Your college portal says **80% attendance**. Can you take Friday off?

Bunk Karo uses your timetable to work out how many lectures you can miss and still finish the semester at 75%. If you’re already below 75%, it shows how many classes you need to attend and whether there’s still time to catch up.

**[Open the calculator](https://letsbunk.me/calculation)** · [The 75% rule](https://letsbunk.me/guide/75-percent-attendance-rule) · [Run locally](#run-locally)

[![Bunk Karo homepage with a paper plane flying over the mountains at sunset and the question “Can I bunk today?”](docs/bunk-karo.jpg)](https://letsbunk.me/)

## So, about Friday

It’s Thursday evening. You’ve attended **40 of 50** lectures. There are another 50 on the timetable, including five tomorrow.

**If the cutoff is at the end of the semester, yes.** You need 35 more lectures to reach 75 out of 100. That gives you 15 to miss, including Friday’s five.

**If the cutoff is this Friday, go to at least two classes.** Skip all five and you’ll be at 40 out of 55 (72.7%). Attend two and you’ll be at 42 out of 55 (76.4%).

Bunk Karo calculates the **end-of-semester** result. Here’s what it looks like at three different starting percentages.

| Attendance today | Out of 50 lectures left |
| --- | --- |
| **80%** · 40 attended | You can miss up to **15**. |
| **68%** · 34 attended | Attend at least **41** to reach 75%. |
| **46%** · 23 attended | Even with all 50, you’ll finish at **73%**. |

## Getting the count right

- **Dates.** The calculator counts all lectures through the current date. If your portal last updated on Thursday, use Thursday as the current date.
- **Timetable.** Pick your usual class days and add holidays. Enter regular lectures separately from labs. Six lectures and a lab worth two count as eight that day.
- **Attendance.** Enter the percentage from your portal or pick a range. The lower end gives the more cautious estimate.

If your college applies the cutoff per subject, check each subject separately. An overall 75% can hide a shortage in one course.

## Run locally

You’ll need Node.js and npm. Tested with Node.js 24.

```sh
git clone https://github.com/Anshsrivastavaaa/lets-bunk.git
cd lets-bunk
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Express serves the site and the API together. No database or API keys are required.

Run `npm test` to check the input validation, calendar logic and attendance calculations.

### Follow a calculation through the code

1. The [form](public/calculation.html) collects your schedule. [Browser JavaScript](public/js/app.js) sends it to [`POST /calculate`](server/routes/calculate.js).
2. The [calendar helpers](server/utils/dateHelpers.js) count lectures held and remaining, including labs and excluding holidays.
3. The [attendance calculator](server/services/attendanceCalculator.js) works out the numbers shown on the [results page](public/results.html).
