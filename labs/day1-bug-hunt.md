# Day 1 | Lab 1: Bug hunt

**Goal:** Turn a surprising result into a repeatable observation, then use Copilot to check your reasoning. Work on your chosen track with fictional records only.

## Steps

1. Open the repository on `main`. In VS Code Chat, choose **Lab Setup** and send `Set me up for Day 1.` Choose Java or Python. Record the starting test results.
2. Open the local URL, then choose **Open directory**. Explore a practice before investigating the four reports below.
3. Pick one symptom. Record the exact inputs, what you expected and what actually happened. Repeat it before asking for code changes.
4. Ask Copilot to explain the request path. Compare its explanation with what you can see in the browser and debugger.
5. Decide what evidence would prove the behavior is correct. Make one small change at a time, repeat the action and run your tests. Continue with the next symptom.

## What users reported

| Symptom | Where to look |
| --- | --- |
| 1. A license shows as expired on its expiration date. | Try the License report for **PA** as of **April 3, 2026**. |
| 2. A search returns no providers for a state that has practices. | Type the state code in lowercase. |
| 3. The License report sometimes fails to load. | The License report opens on **All states**. Compare it with **MD**. |
| 4. The provider total and the records visible across the pages disagree. | Try **Maryland** at **10 per page**. |

## Lab log

Use one row per symptom. Record what you observed before making a change.

| Symptom | Inputs | Expected | Actual | Copilot technique that found it | Test name |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

## Prompts to try

> Walk me through the request I just made. Explain each step in plain language. Do not edit anything or give me the solution.

> Here are my inputs, expected result and actual result. Ask me one question that would help distinguish two possible explanations.

> Review my proposed change against my observation. What else should I check before accepting it?

## Done when

- [ ] I can reproduce and describe each of the four symptoms.
- [ ] I can explain the evidence for each change in my own words.
- [ ] I repeated the original actions and recorded my test results.

**Stuck?** Change one input at a time. Share the two observations with a partner or the instructor, without real records or credentials.
