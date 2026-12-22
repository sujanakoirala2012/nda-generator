# NDA Playbook Generator

**Answer a few questions and get a draft mutual or one-way NDA, a reason for every clause, and a playbook for each number.**

A browser tool for lawyers, legal ops teams, founders and students. It asks who you are, where each side is based, who is sharing, what stage the deal is at, whether personal data is involved and whether the other side works in your sector. It then assembles an NDA from a clause bank, suggests a governing law and forum, and flags the risks that matter.

It is plain HTML, CSS and JavaScript. There is no build step, no server code and no network calls. Nothing you type leaves your browser, and nothing is stored.

> A drafting aid, not legal advice. Check the result against the law that applies before anyone signs.

## What it does

- **One-way or mutual.** You say which party is sharing. In a one-way NDA the sharing party becomes **Party A, the Discloser**, and the other becomes Party B, the Recipient. If both share, you get a mutual NDA.
- **Every number has a default and a choice.** Notice periods, secrecy period, term, non-circumvention and non-solicitation tails and data-breach hours each show the default. Keep it, or set your own. The tool warns when your number falls outside the usual range.
- **Optional clauses, pre-set by your role.** If you are the Discloser, pro-Discloser clauses (indemnity, legal costs, strict care, no bond) are ticked. If you are the Recipient, they are not. Non-circumvention is optional for either party. Non-solicitation ticks itself when the other side works in your sector.
- **Law and courts.** If both sides are in the same country, it suggests that country's law and courts. If they are in different countries, it offers two routes: push your home country's law and courts, or a neutral arbitration (law, seat and rules suggested, editable). You type the court and its location yourself.
- **Personal data.** If personal data is shared, a data clause is added and the data law for each country involved is named.
- **Three views.** The agreement, a "why these clauses" note for each clause, and a flags and playbook tab (cross-border risk, individual versus company signatories, enforceability notes, the fallback range for each number).
- **Output.** Copy, download as .DOC or .TXT, or print.

## Run it

Open `index.html` in a browser. Or serve the folder:

```powershell
python -m http.server 8770 --bind 127.0.0.1
```

Then visit `http://localhost:8770/`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The intake form and output panes |
| `nda.js` | Intake logic, suggestions, flags, assembly and export |
| `clauses.js` | The clause bank, generated from `clause-library.md` |
| `clause-library.md` | The clause bank in readable form, with an intent line for each clause |
| `samples/` | Static example outputs from an earlier version |

## Clause wording

Every clause was written from scratch in plain English. No clause was copied from a published template, and no personal or client details are in the library. Two clauses (personal data and non-solicitation) are new and have no source template.

## Generated copies

Every generated copy carries a small footer line crediting the generator. In the preview it is part of the page, in copied text and .TXT it is the last line, in .DOC it is a real Word footer, and in print it repeats on each page. The text sits in one constant at the top of `nda.js`. A Word or text file can be edited by anyone who receives it, and the code is MIT licensed, so this is a credit line, not a lock.

## Limits you should know

- Statutory references (data protection laws, section 27 of the Indian Contract Act, California section 16600) are indicative. Verify them before relying on them.
- The governing-law suggestion is a starting point, not advice.
- The .DOC file is an HTML document that Word opens. It was not opened in Word during testing.

## Credits

Conceived by Sujana Koirala. Built together with Claude (Anthropic).

## Licence

MIT. See `LICENSE`.
