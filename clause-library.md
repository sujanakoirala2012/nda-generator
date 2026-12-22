# NDA clause library (v0.1, reworded, no personal data)

Status: draft for review. Not legal advice. A drafting aid only.

This library is the text bank for the NDA generator. Every clause was rewritten from scratch in plain English. Names, addresses, entity details, venues and dates were removed and replaced with `{{PLACEHOLDERS}}`. Anything the generator will decide from the intake questions is a placeholder or a marked variant.

## How the generator will use this

- **Role words.** `Discloser` is the Party sharing information. `Recipient` is the Party receiving it. In a mutual NDA each Party is a Discloser and a Recipient, depending on who is sharing. In a one-way NDA only one Party is the Discloser.
- **Variants.** Where the mutual and one-way positions differ, the clause has a `[MUTUAL]` and a `[ONE-WAY]` version. The generator picks one.
- **Conditions.** `[IF ...]` marks a clause that is added only when an intake answer calls for it.
- **Intent line.** The italic line under each heading records what the clause is for. It is a reviewer note and the basis for the "why this clause" note in the output.

## Placeholders

| Placeholder | Meaning | Suggested default |
|---|---|---|
| `{{EFFECTIVE_DATE}}` | Date the agreement starts | Signature date |
| `{{PARTY_A_NAME}}`, `{{PARTY_B_NAME}}` | Full legal names | Entered by user |
| `{{PARTY_A_DESCRIPTOR}}`, `{{PARTY_B_DESCRIPTOR}}` | "an individual residing at ..." or "a company incorporated in ... with its office at ..." | Built from intake |
| `{{PURPOSE}}` | What the information is shared for | Entered by user |
| `{{BREACH_NOTICE_DAYS}}` | Days to report a leak | 5 business days |
| `{{COMPELLED_NOTICE_DAYS}}` | Days to report a legal demand | 5 business days |
| `{{CONF_YEARS}}`, `{{CONF_START}}` | Length and start of the secrecy period | 5 years, from the Effective Date (same for mutual and one-way) |
| `{{TERM_YEARS}}` | Length of the agreement | 2 years (same for mutual and one-way) |
| `{{NONCIRC_TAIL_MONTHS}}` | Months the non-circumvention lasts after the term | 12 months |
| `{{GOVERNING_LAW}}` | Law that governs | Suggested by intake, editable |
| `{{COURT_NAME}}`, `{{COURT_LOCATION}}` | Court and place for disputes | Typed by user |
| `{{SIGNATORY_*}}` | Signing person's name, title, date, email, address | Entered by user |

---

## A. Opening

### C01 Parties
*Intent: identify who is bound, and whether each is an individual or an entity.*

This Agreement is made on {{EFFECTIVE_DATE}} between:

1. {{PARTY_A_NAME}}, {{PARTY_A_DESCRIPTOR}} ("{{PARTY_A_SHORT}}"); and
2. {{PARTY_B_NAME}}, {{PARTY_B_DESCRIPTOR}} ("{{PARTY_B_SHORT}}").

Each is a "Party" and together they are the "Parties". `[ONE-WAY]` {{PARTY_A_SHORT}} is the "Discloser" and {{PARTY_B_SHORT}} is the "Recipient". `[MUTUAL]` A Party is the "Discloser" when it shares information and the "Recipient" when it receives information.

`[ONE-WAY, optional]` References to the Discloser include its subsidiaries, affiliates and representatives.

### C02 Purpose
*Intent: tie all sharing to one stated reason, so use outside it is a breach.*

The Parties are sharing non-public information so that they can {{PURPOSE}} (the "Purpose"). `[ONE-WAY]` The Recipient is considering a business relationship with the Discloser (the "Potential Transaction") and will review the information to assess it.

---

## B. What is protected

### C03 Confidential Information
*Intent: a wide definition, covering any form, and covering notes the Recipient makes from the information.*

"Confidential Information" means any information that is not public and that a Discloser, or anyone acting for it, makes available to the Recipient in connection with the Purpose. It can be said aloud, written down, shown, stored electronically or held in any other form, and it does not need to carry a confidential label. It includes business plans and models, financial and technical data, designs, processes, software and source code, research, customer and supplier lists, marketing strategies, trade secrets, `[IF personal data]` personal data, and any notes, summaries or analyses that the Recipient or its Representatives prepare from any of it ("Derived Materials"). `[IF already sharing]` It also covers information shared before the Effective Date in connection with the Purpose.

### C04 Exclusions
*Intent: four standard carve-outs, each to be proved by the Recipient with records.*

The following falls outside the definition of Confidential Information, provided the Recipient can prove it from written records:

(a) it is or becomes public, other than through a breach of this Agreement;
(b) the Recipient lawfully held it before the Discloser shared it;
(c) the Recipient received it from a third party that was free to share it; or
(d) the Recipient developed it independently, without using or referring to the Discloser's information.

### C05 The discussions themselves
*Intent: the fact of the talks, their status and any terms are secret too. Both sources treat this as essential.*

Without the other Party's prior written consent, a Party will not tell any third party that the Parties are in discussions about the Purpose, how those discussions are going, or what terms have been discussed. The only exceptions are disclosures the law requires and disclosures to Representatives under clause C07. Each Party treats this as a material term, and the Discloser would not share information without it.

### C06 Identity of people and relationships `[ONE-WAY, optional in MUTUAL]`
*Intent: the Recipient must not reveal who is involved in the Discloser's business.*

Without the Discloser's prior written consent, the Recipient, and anyone acting for it, will not tell a third party who is involved in the Discloser's business. This includes the Discloser's officers, employees, agents, customers, suppliers and business partners. Disclosures required by law are the only exception. The Discloser treats this as a material term and would not share information without it.

---

## C. How the Recipient must behave

### C07 Use, non-disclosure and Representatives
*Intent: use only for the Purpose, share only with people who need it and are bound, and the Recipient answers for them.*

The Recipient will use Confidential Information only for the Purpose. It will not disclose it to anyone, or use it for its own benefit or anyone else's outside the Purpose, whether directly or indirectly.

The Recipient may share Confidential Information only with those of its employees, officers, directors, contractors, agents and professional advisers (legal, accounting and financial) `[ONE-WAY, optional]` and its lenders and shareholders ("Representatives") who:

(a) need it for the Purpose;
(b) have been told it is confidential; and
(c) are bound by duties of confidentiality at least as strict as these.

The Recipient is responsible for anything a Representative does, or fails to do, that would be a breach of this Agreement if the Recipient had done it. It is also responsible for anyone who obtains Confidential Information through the Recipient or a Representative.

### C08 Standard of care
*Intent: protect it at least as well as the Recipient's own secrets, and never below reasonable care.*

`[STANDARD]` The Recipient will protect Confidential Information with at least the care it gives its own confidential material, and never less than reasonable care. It will store and send the information securely and keep it from unauthorised access, including in electronic form.

`[STRICT, one-way default]` The Recipient will protect Confidential Information with a high degree of care. It will store and send it securely, keep it from unauthorised access, and make reasonable efforts to keep electronic copies free of malware.

### C09 Reporting a leak
*Intent: tell the Discloser in writing, within a fixed time, if the Recipient finds misuse or unauthorised disclosure.*

If the Recipient becomes aware of any misuse, misappropriation or unauthorised disclosure of Confidential Information, it will tell the Discloser in writing within {{BREACH_NOTICE_DAYS}} business days.

### C10 Legal demands to disclose
*Intent: warn the Discloser, let it fight the demand at its cost, and hand over only what is required.*

If the Recipient or a Representative is required by law, regulation, court order, subpoena or a government body to disclose Confidential Information, the Recipient will:

(a) notify the Discloser in writing promptly, and within {{COMPELLED_NOTICE_DAYS}} business days, unless the law forbids notice, with details of the demand;
(b) consult the Discloser on whether to resist or narrow the demand;
(c) at the Discloser's expense, cooperate with its efforts to obtain a protective order or other assurance of confidential treatment; and
(d) disclose only the part that is legally required, using reasonable efforts to have it treated as confidential.

### C11 Restricted activities
*Intent: no reverse engineering, no commercial derivatives, no patent filings built on the information.*

Unless the Discloser agrees in writing in advance, the Recipient will not:

(a) take apart, decompile or otherwise reverse engineer anything that embodies Confidential Information, directly or through independent research;
(b) build commercial derivative works based on it; or
(c) file, or help anyone else file, a patent application that contains subject matter taken from it.

### C12 Non-circumvention `[choose a variant]`
*Intent: do not go around the other Party to deal with the people it introduced.*

`[MUTUAL, introductions]` For as long as this Agreement lasts, and for {{NONCIRC_TAIL_MONTHS}} months after it ends, neither Party will bypass the other by dealing directly with a person the other introduced to it in connection with the Purpose, such as a client, customer, contractor, collaborator or professional contact. It may deal with that person only through the introducing Party, or with that Party's written consent. This does not apply to a relationship that existed before the Effective Date, or that was developed independently without relying on Confidential Information. If a Party breaches this clause, the other Party may seek an injunction in addition to its other remedies.

`[ONE-WAY, deal context]` While this Agreement is in force, the Recipient will not, without the Discloser's prior written consent:

(a) pursue the Potential Transaction, or deal with any interested party connected to the Discloser's business, other than through the Discloser;
(b) contact such a party directly or indirectly, or seek an introduction to one; or
(c) use Confidential Information in a way that harms the Discloser.

All communications about the Potential Transaction, requests for more information and questions about process will go to the Discloser, not to any other party. The Discloser may take part in any dealings the Recipient has with parties the Recipient introduces.

---

## D. Ending and returning

### C13 Return or destruction
*Intent: hand back or destroy on request, including notes, and confirm in writing.*

When the Discloser asks in writing, the Recipient will without delay hand back, or securely destroy, everything it or its Representatives hold that is Confidential Information or Derived Materials. On the Discloser's written request it will also confirm in writing that this has been done.

### C14 Backup copies
*Intent: routine IT backups need not be deleted early, but stay protected.*

The Recipient does not have to erase copies held in routine electronic backups before they are overwritten in the normal course of system maintenance. Those copies remain subject to this Agreement for as long as they exist.

### C15 Duration of secrecy
*Intent: a fixed secrecy period, but trade secrets stay protected for as long as they are trade secrets.*

The Recipient's duties of confidentiality and non-use continue for {{CONF_YEARS}} years from {{CONF_START}}. For any information that is a trade secret under applicable law, they continue for as long as it remains a trade secret, if that is longer.

### C16 Term and termination
*Intent: the agreement itself has a fixed life, and can be ended early only by both Parties.*

This Agreement runs for {{TERM_YEARS}} years from the Effective Date, unless both Parties agree in writing to end it sooner. Expiry or early termination does not end any obligation that is meant to continue under clause C15 or clause C28.

---

## E. Rights, risk and money

### C17 Ownership and no licence
*Intent: the information stays the Discloser's, and sharing it gives the Recipient no rights.*

Confidential Information remains the Discloser's property. Sharing it gives the Recipient no licence, ownership or other right, whether express or implied, in any patent, copyright, trademark, trade name, logo, trade secret, invention, discovery or improvement, whenever it was made, before or after signing.

### C18 Work product and existing IP `[MUTUAL]`
*Intent: each Party keeps what it creates and what it already owned.*

Materials a Party creates by its own work during the Purpose, such as code, software, documents, designs and algorithms ("Work Product"), belong to that Party together with all related intellectual property. This Agreement does not transfer any right in Work Product to the other Party unless they agree otherwise in writing. Each Party also keeps its existing intellectual property, and anything it develops independently without using the other Party's Confidential Information.

### C19 No obligation, no warranty
*Intent: nobody has to share anything or sign anything further, and information is given without promises.*

Nothing in this Agreement requires either Party to share any information, to keep talking, or to sign anything further. Information is provided "as is". The Discloser makes no promise, express or implied, that it is accurate or complete.

### C20 No commitment before a definitive agreement `[ONE-WAY, optional in MUTUAL]`
*Intent: no legal duty about the deal itself until a signed agreement exists.*

Unless and until the Parties sign a definitive written agreement about the Potential Transaction, neither Party is under any legal obligation about it, whether from this Agreement or from anything either of them or their Representatives say or write. The only exception is what this Agreement itself provides.

### C21 Publicity
*Intent: no press release or public comment without consent.*

The Recipient will not issue, or allow anyone else to issue, a press release or public statement about the talks, the proposed deal, this document or the information shared, unless the Discloser has first agreed in writing.

### C22 Remedies
*Intent: money may not be enough, so injunctive relief is available and the Recipient cannot argue otherwise.*

Each Party accepts that a breach of this Agreement could cause harm that damages cannot adequately repair. The Discloser may therefore seek an injunction, specific performance or other equitable relief, in addition to any other remedy. The Recipient will not argue in those proceedings that damages would be an adequate remedy. `[ONE-WAY, optional]` No bond or other security is required for an injunction.

### C23 Indemnity `[ONE-WAY, optional in MUTUAL]`
*Intent: the Recipient covers the Discloser's losses from a breach, including through its Representatives.*

The Recipient will defend and indemnify the Discloser, and hold it harmless, against all claims, liabilities, losses, damages (direct, indirect and consequential) and expenses, including reasonable legal fees, that the Discloser suffers as a result of a breach of this Agreement. This includes unauthorised use or disclosure of Confidential Information, and any careless or deliberate act or failure to act by the Recipient, its Representatives, or anyone to whom they pass Confidential Information.

### C24 Legal costs
*Intent: the winner in a dispute can recover its legal fees and court costs.*

If the Parties end up in a dispute over what this Agreement covers, the winning Party may recover its reasonable legal fees and court costs from the other, in addition to any other relief it is given.

### C25 Jury waiver `[IF courts in the United States]`
*Intent: disputes are heard by a judge alone.*

To the extent the law allows, each Party knowingly and voluntarily gives up any right to a jury trial in any proceeding arising from or connected with this Agreement, or with the relationship between the Parties, their affiliates, successors or assigns. This covers claims, counterclaims, cross-claims and third-party claims, whether based on contract, tort, statute or anything else. Each Party agrees that any such proceeding will be heard by a judge without a jury.

---

## F. Boilerplate

### C26 Governing law and courts
*Intent: one named law and one named court. The generator suggests, the user confirms and types the court.*

This Agreement is governed by the laws of {{GOVERNING_LAW}}, without applying its conflict-of-laws rules. `[EXCLUSIVE]` The {{COURT_NAME}} sitting in {{COURT_LOCATION}} has exclusive jurisdiction over any dispute arising from or connected with this Agreement, and each Party irrevocably submits to it. `[NON-EXCLUSIVE]` Each Party submits to the non-exclusive jurisdiction of the {{COURT_NAME}} sitting in {{COURT_LOCATION}}. `[ARBITRATION]` Any dispute arising from or connected with this Agreement will be finally resolved by arbitration under {{ARB_RULES}}. The seat of arbitration is {{COURT_LOCATION}}, the language is English, and the tribunal has one arbitrator. Nothing in this clause stops a Party from asking any competent court for urgent injunctive relief to protect Confidential Information.

### C27 Notices
*Intent: notices in writing, by a method that proves delivery, effective on actual receipt.*

A notice under this Agreement must be in writing. It must be delivered by hand, by registered or certified post with proof of delivery, or by an internationally recognised courier, to the address or email address in the signature block, or to any other address a Party has given in writing. A notice takes effect when it is actually received.

### C28 Survival
*Intent: duties that are meant to outlast the agreement do outlast it.*

Obligations that by their nature are meant to continue after this Agreement ends, including confidentiality and non-use for the period in clause C15, and any indemnity under clause C23, remain in force after expiry or termination.

### C29 Entire agreement and changes
*Intent: this document is the whole deal on its subject, and changes need both signatures.*

This Agreement is the whole agreement between the Parties on its subject matter and replaces all earlier discussions and understandings about it, written or oral. It can be changed, and a right under it can be waived, only in a signed writing that both Parties have signed and that says so expressly.

### C30 No waiver
*Intent: a delay is not a waiver.*

A delay or failure to exercise a right under this Agreement is not a waiver of that right. Using a right once, or in part, does not stop a Party from using it again or in full.

### C31 Severability
*Intent: a bad clause falls out and the rest survives.*

Should a court or authority find that any part of this Agreement conflicts with a law, regulation, rule, order or decree, the rest of the Agreement is not affected. The offending provision is treated as deleted, but only to the minimum extent needed to cure the breach.

### C32 Affiliates and successors
*Intent: binds successors and assigns, and the Parties' related companies.*

This Agreement binds and benefits the Parties and their successors and permitted assigns. Each Party also confirms that it binds the subsidiaries and other related or affiliated entities that it now owns, or later owns, or has an interest in.

### C33 Assignment
*Intent: no transfer of rights or duties without consent, and a transfer does not release the transferor.*

`[ONE-WAY]` The Recipient may not hand over, transfer or charge any of its rights or duties here to an outside party without the Discloser's prior written consent. `[MUTUAL]` Neither Party may do so without the other's prior written consent. A permitted assignment does not release the assigning Party from its obligations. An assignment made in breach of this clause is void. "Assignment" includes any transfer or encumbrance of all or part of the rights or obligations under this Agreement.

### C34 Authority
*Intent: the signatory is allowed to sign.*

Each Party confirms that it, and the person signing for it, has full authority to enter into this Agreement.

### C35 Counterparts and electronic signature
*Intent: separate signed copies together make one agreement, and e-signatures count.*

This Agreement may be signed in separate counterparts, and together they make one agreement. Signatures sent electronically, or as scanned copies, are valid and binding.

### C36 Headings
*Intent: headings do not change the meaning.*

Headings are for convenience only and do not affect how this Agreement is read.

---

## F2. Conditional clauses (written fresh, not in the source templates)

### C37 Personal data `[IF personal data]`
*Intent: if personal data is shared, the Recipient handles it lawfully, securely and only for the Purpose, and tells the Discloser quickly if it leaks.*

Where Confidential Information includes personal data, the Recipient will:

(a) use it only for the Purpose and in line with the Discloser's written instructions;
(b) protect it with technical and organisational measures suited to the risk;
(c) not transfer it to another country unless the transfer complies with the data protection law that applies;
(d) tell the Discloser without undue delay, and within {{DATA_BREACH_HOURS}} hours of becoming aware, of any breach of security affecting it;
(e) help the Discloser answer requests from individuals and regulators; and
(f) delete or return it when the Discloser asks, unless the law requires the Recipient to keep it.

Each Party will comply with the data protection laws that apply to it, including {{DATA_LAWS}}. If the nature or volume of the data calls for it, the Parties will sign a separate data processing or data transfer agreement before any personal data is shared.

### C38 Non-solicitation `[IF same sector]`
*Intent: do not poach the other side's people or clients using what you learned in the talks. Fair competition stays allowed.*

For as long as this Agreement lasts, and for {{NONSOLICIT_MONTHS}} months after it ends, `[MUTUAL]` neither Party will, without the other's prior written consent, `[ONE-WAY]` the Recipient will not, without the Discloser's prior written consent:

(a) actively solicit for employment or engagement any employee or contractor of the other Party whom it met or learned of through the Purpose; or
(b) knowingly encourage any client or customer of the other Party, first identified to it through the Purpose, to end or reduce its dealings with that other Party.

General advertising that is not aimed at the other Party's people, and hiring someone who responds to it, is not a breach. This clause does not stop either Party from competing fairly.

---

## G. Signature block

Signed by the Parties on the Effective Date.

**{{PARTY_A_NAME}}**
Name: {{SIGNATORY_A_NAME}}   Title: {{SIGNATORY_A_TITLE}}
Signature: ____________________   Date: ____________
Email: ____________________   Address: ____________________

**{{PARTY_B_NAME}}**
Name: {{SIGNATORY_B_NAME}}   Title: {{SIGNATORY_B_TITLE}}
Signature: ____________________   Date: ____________
Email: ____________________   Address: ____________________

---

## H. Written fresh for the intake questions

| Clause | Trigger | Status |
|---|---|---|
| C37 Personal data and data protection | "Who are you sharing personal data with?" | Written fresh. Neither source has one. The generator names the data law for each country involved. |
| C38 Non-solicitation of staff and clients | "Do they work in the same sector as you?" | Written fresh. Neither source has one. Enforceability varies by country, so the generator adds a note. |
| Arbitration variant of C26 | Chosen as the forum | Written fresh. |
| Earlier-disclosure sentence in C03 | "Have you already started sharing information?" | Written fresh. |

## I. Changes beyond rewording

These are the only places where the effect differs from the source wording. Each is a deliberate fix. Please confirm or reverse each one.

1. **Required-by-law disclosure.** One source listed it as an exclusion from "Confidential Information". I moved it to C10 as a permitted disclosure with conditions. An exclusion would mean the information stops being confidential the moment a law asks for it.
2. **Notice unless forbidden.** C10(a) adds "unless the law forbids notice". Without it the Recipient can be forced to break the agreement or the law.
3. **Survival.** One source said everything survives any termination while also ending after three years. C28 ties survival to the secrecy period in C15.
4. **Fixed numbers became inputs.** The sources hard-coded 5 business days, 12 months, 5 years, 2 years and 3 years. They are now placeholders with suggested defaults.
5. **Jury waiver is conditional.** It appears only when the chosen courts are in the United States.
6. **Law and courts are inputs.** The sources fixed a US state law and a county court. Both are now chosen from intake or typed by the user.
7. **Sole-party wording made role-neutral.** Clauses that named one Party as bound (indemnity, fees, assignment, authority) are tagged `[ONE-WAY]` or `[MUTUAL]` so the right version is used.
