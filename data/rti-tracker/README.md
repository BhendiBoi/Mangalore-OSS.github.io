# RTI tracker

What we asked public offices under the Right to Information Act, 2005, when the answer is due, and what came back. Nothing is sent from here: a person files each request in their own name, and then notes it in this list.

- [`requests.csv`](requests.csv): one row for each request
- [`requests/`](requests/): the text of each request, ready to copy

## Take one, or add one

1. Look in `requests.csv` for a row with the status `draft`. Say in an issue that you take it, so that two people do not send the same one. For a new idea, open an issue first.
2. Copy the text, put in your own name and address, and send it. **Your name and address never go into this repository.**
3. Ask for the receipt. The office has to give one.
4. Send a pull request that fills in `status` and `received_by_office`. The dates that follow are worked out by the check:

```bash
node scripts/rti-tracker/check.mjs
```

It also says which answers are late, and stops if a text is too long or holds a phone number or an email address.

## The rules for a request in Karnataka

- **Who:** any citizen of India. No reason has to be given.
- **Fee:** ₹10 with the application, by Indian postal order, demand draft, banker's cheque or pay order in favour of the State Public Information Officer, or in cash. Copies cost ₹2 for an A4 page and ₹50 for a disc.
- **One subject, normally no more than 150 words.** If there are more subjects, the officer may answer only the first.
- **Form:** Form A of the rules, or a plain letter with the same details: your name and address, what you ask for, for which years, and the office.
- **Answer:** within 30 days after the office got it.
- **No answer, or a refusal:** a first appeal within 30 days to the senior officer of the same office.

Read on 27 December 2026 in the [Act](https://www.iitg.ac.in/rti/links/rti-act.pdf), the [Karnataka rules of 2005](https://www.humanrightsinitiative.org/programs/ai/rti/india/states/karnataka/karnataka_rti_rules_2005.pdf) and [their change of 2008](https://www.humanrightsinitiative.org/programs/ai/rti/india/states/karnataka/karnataka_rti_rules_2005_amended.pdf). **Not checked:** whether the rules changed after 2008, and whether Mangaluru City Corporation takes requests on the [state's online portal](https://rtionline.karnataka.gov.in). This is not legal advice.

## What each column means

| Column | Meaning |
| --- | --- |
| `request_id` | number of the request, the same for good; also the name of its text file |
| `title`, `why` | what is asked, and what it is for |
| `office` | the public office it goes to |
| `status` | `draft`, `filed`, `answered`, `partly` (only a part came), `refused`, `appealed`, `closed` |
| `received_by_office` | day on the receipt |
| `answered_on` | day of the answer |
| `answer_reference` | number of the office's letter |
| `result` | what came back, in a sentence |
| `may_be_published` | `yes`, `no` or `not said`: a copy is not yet the right to publish it |
| `data` | link to what was added here because of it |
| `issue` | where it is talked about |

## Never in here

Names, addresses, phone numbers and signatures of people who file, the scanned letters, owners of buildings, property numbers and tax records.
