/* Generated from clause-library.md. Do not edit by hand. */
window.NDA_CLAUSES=[
 {
  "id": "C01",
  "title": "Parties",
  "intent": "identify who is bound, and whether each is an individual or an entity.",
  "body": "This Agreement is made on {{EFFECTIVE_DATE}} between:\n\n1. {{PARTY_A_NAME}}, {{PARTY_A_DESCRIPTOR}} (\"{{PARTY_A_SHORT}}\"); and\n2. {{PARTY_B_NAME}}, {{PARTY_B_DESCRIPTOR}} (\"{{PARTY_B_SHORT}}\").\n\nEach is a \"Party\" and together they are the \"Parties\". @@ONEWAY@@ {{PARTY_A_SHORT}} is the \"Discloser\" and {{PARTY_B_SHORT}} is the \"Recipient\". @@MUTUAL@@ A Party is the \"Discloser\" when it shares information and the \"Recipient\" when it receives information.\n\n@@AFFIL@@ References to the Discloser include its subsidiaries, affiliates and representatives."
 },
 {
  "id": "C02",
  "title": "Purpose",
  "intent": "tie all sharing to one stated reason, so use outside it is a breach.",
  "body": "The Parties are sharing non-public information so that they can {{PURPOSE}} (the \"Purpose\"). @@ONEWAY@@ The Recipient is considering a business relationship with the Discloser (the \"Potential Transaction\") and will review the information to assess it."
 },
 {
  "id": "C03",
  "title": "Confidential Information",
  "intent": "a wide definition, covering any form, and covering notes the Recipient makes from the information.",
  "body": "\"Confidential Information\" means any information that is not public and that a Discloser, or anyone acting for it, makes available to the Recipient in connection with the Purpose. It can be said aloud, written down, shown, stored electronically or held in any other form, and it does not need to carry a confidential label. It includes business plans and models, financial and technical data, designs, processes, software and source code, research, customer and supplier lists, marketing strategies, trade secrets, @@DATA@@ personal data, and any notes, summaries or analyses that the Recipient or its Representatives prepare from any of it (\"Derived Materials\"). @@PRIOR@@ It also covers information shared before the Effective Date in connection with the Purpose."
 },
 {
  "id": "C04",
  "title": "Exclusions",
  "intent": "four standard carve-outs, each to be proved by the Recipient with records.",
  "body": "The following falls outside the definition of Confidential Information, provided the Recipient can prove it from written records:\n\n(a) it is or becomes public, other than through a breach of this Agreement;\n(b) the Recipient lawfully held it before the Discloser shared it;\n(c) the Recipient received it from a third party that was free to share it; or\n(d) the Recipient developed it independently, without using or referring to the Discloser's information."
 },
 {
  "id": "C05",
  "title": "The discussions themselves",
  "intent": "the fact of the talks, their status and any terms are secret too. Both sources treat this as essential.",
  "body": "Without the other Party's prior written consent, a Party will not tell any third party that the Parties are in discussions about the Purpose, how those discussions are going, or what terms have been discussed. The only exceptions are disclosures the law requires and disclosures to Representatives under clause C07. Each Party treats this as a material term, and the Discloser would not share information without it."
 },
 {
  "id": "C06",
  "title": "Identity of people and relationships",
  "intent": "the Recipient must not reveal who is involved in the Discloser's business.",
  "body": "Without the Discloser's prior written consent, the Recipient, and anyone acting for it, will not tell a third party who is involved in the Discloser's business. This includes the Discloser's officers, employees, agents, customers, suppliers and business partners. Disclosures required by law are the only exception. The Discloser treats this as a material term and would not share information without it."
 },
 {
  "id": "C07",
  "title": "Use, non-disclosure and Representatives",
  "intent": "use only for the Purpose, share only with people who need it and are bound, and the Recipient answers for them.",
  "body": "The Recipient will use Confidential Information only for the Purpose. It will not disclose it to anyone, or use it for its own benefit or anyone else's outside the Purpose, whether directly or indirectly.\n\nThe Recipient may share Confidential Information only with those of its employees, officers, directors, contractors, agents and professional advisers (legal, accounting and financial) @@LENDERS@@ and its lenders and shareholders (\"Representatives\") who:\n\n(a) need it for the Purpose;\n(b) have been told it is confidential; and\n(c) are bound by duties of confidentiality at least as strict as these.\n\nThe Recipient is responsible for anything a Representative does, or fails to do, that would be a breach of this Agreement if the Recipient had done it. It is also responsible for anyone who obtains Confidential Information through the Recipient or a Representative."
 },
 {
  "id": "C08",
  "title": "Standard of care",
  "intent": "protect it at least as well as the Recipient's own secrets, and never below reasonable care.",
  "body": "@@CARE_STD@@ The Recipient will protect Confidential Information with at least the care it gives its own confidential material, and never less than reasonable care. It will store and send the information securely and keep it from unauthorised access, including in electronic form.\n\n@@CARE_STRICT@@ The Recipient will protect Confidential Information with a high degree of care. It will store and send it securely, keep it from unauthorised access, and make reasonable efforts to keep electronic copies free of malware."
 },
 {
  "id": "C09",
  "title": "Reporting a leak",
  "intent": "tell the Discloser in writing, within a fixed time, if the Recipient finds misuse or unauthorised disclosure.",
  "body": "If the Recipient becomes aware of any misuse, misappropriation or unauthorised disclosure of Confidential Information, it will tell the Discloser in writing within {{BREACH_NOTICE_DAYS|business days}}."
 },
 {
  "id": "C10",
  "title": "Legal demands to disclose",
  "intent": "warn the Discloser, let it fight the demand at its cost, and hand over only what is required.",
  "body": "If the Recipient or a Representative is required by law, regulation, court order, subpoena or a government body to disclose Confidential Information, the Recipient will:\n\n(a) notify the Discloser in writing promptly, and within {{COMPELLED_NOTICE_DAYS|business days}}, unless the law forbids notice, with details of the demand;\n(b) consult the Discloser on whether to resist or narrow the demand;\n(c) at the Discloser's expense, cooperate with its efforts to obtain a protective order or other assurance of confidential treatment; and\n(d) disclose only the part that is legally required, using reasonable efforts to have it treated as confidential."
 },
 {
  "id": "C11",
  "title": "Restricted activities",
  "intent": "no reverse engineering, no commercial derivatives, no patent filings built on the information.",
  "body": "Unless the Discloser agrees in writing in advance, the Recipient will not:\n\n(a) take apart, decompile or otherwise reverse engineer anything that embodies Confidential Information, directly or through independent research;\n(b) build commercial derivative works based on it; or\n(c) file, or help anyone else file, a patent application that contains subject matter taken from it."
 },
 {
  "id": "C12",
  "title": "Non-circumvention",
  "intent": "do not go around the other Party to deal with the people it introduced.",
  "body": "@@NC_MUTUAL@@ For as long as this Agreement lasts, and for {{NONCIRC_TAIL_MONTHS|months}} after it ends, neither Party will bypass the other by dealing directly with a person the other introduced to it in connection with the Purpose, such as a client, customer, contractor, collaborator or professional contact. It may deal with that person only through the introducing Party, or with that Party's written consent. This does not apply to a relationship that existed before the Effective Date, or that was developed independently without relying on Confidential Information. If a Party breaches this clause, the other Party may seek an injunction in addition to its other remedies.\n\n@@NC_ONEWAY@@ While this Agreement is in force, the Recipient will not, without the Discloser's prior written consent:\n\n(a) pursue the Potential Transaction, or deal with any interested party connected to the Discloser's business, other than through the Discloser;\n(b) contact such a party directly or indirectly, or seek an introduction to one; or\n(c) use Confidential Information in a way that harms the Discloser.\n\nAll communications about the Potential Transaction, requests for more information and questions about process will go to the Discloser, not to any other party. The Discloser may take part in any dealings the Recipient has with parties the Recipient introduces."
 },
 {
  "id": "C13",
  "title": "Return or destruction",
  "intent": "hand back or destroy on request, including notes, and confirm in writing.",
  "body": "When the Discloser asks in writing, the Recipient will without delay hand back, or securely destroy, everything it or its Representatives hold that is Confidential Information or Derived Materials. On the Discloser's written request it will also confirm in writing that this has been done."
 },
 {
  "id": "C14",
  "title": "Backup copies",
  "intent": "routine IT backups need not be deleted early, but stay protected.",
  "body": "The Recipient does not have to erase copies held in routine electronic backups before they are overwritten in the normal course of system maintenance. Those copies remain subject to this Agreement for as long as they exist."
 },
 {
  "id": "C15",
  "title": "Duration of secrecy",
  "intent": "a fixed secrecy period, but trade secrets stay protected for as long as they are trade secrets.",
  "body": "The Recipient's duties of confidentiality and non-use continue for {{CONF_YEARS|years}} from {{CONF_START}}. For any information that is a trade secret under applicable law, they continue for as long as it remains a trade secret, if that is longer."
 },
 {
  "id": "C16",
  "title": "Term and termination",
  "intent": "the agreement itself has a fixed life, and can be ended early only by both Parties.",
  "body": "This Agreement runs for {{TERM_YEARS|years}} from the Effective Date, unless both Parties agree in writing to end it sooner. Expiry or early termination does not end any obligation that is meant to continue under clause C15 or clause C28."
 },
 {
  "id": "C17",
  "title": "Ownership and no licence",
  "intent": "the information stays the Discloser's, and sharing it gives the Recipient no rights.",
  "body": "Confidential Information remains the Discloser's property. Sharing it gives the Recipient no licence, ownership or other right, whether express or implied, in any patent, copyright, trademark, trade name, logo, trade secret, invention, discovery or improvement, whenever it was made, before or after signing."
 },
 {
  "id": "C18",
  "title": "Work product and existing IP",
  "intent": "each Party keeps what it creates and what it already owned.",
  "body": "Materials a Party creates by its own work during the Purpose, such as code, software, documents, designs and algorithms (\"Work Product\"), belong to that Party together with all related intellectual property. This Agreement does not transfer any right in Work Product to the other Party unless they agree otherwise in writing. Each Party also keeps its existing intellectual property, and anything it develops independently without using the other Party's Confidential Information."
 },
 {
  "id": "C19",
  "title": "No obligation, no warranty",
  "intent": "nobody has to share anything or sign anything further, and information is given without promises.",
  "body": "Nothing in this Agreement requires either Party to share any information, to keep talking, or to sign anything further. Information is provided \"as is\". The Discloser makes no promise, express or implied, that it is accurate or complete."
 },
 {
  "id": "C20",
  "title": "No commitment before a definitive agreement",
  "intent": "no legal duty about the deal itself until a signed agreement exists.",
  "body": "Unless and until the Parties sign a definitive written agreement about the Potential Transaction, neither Party is under any legal obligation about it, whether from this Agreement or from anything either of them or their Representatives say or write. The only exception is what this Agreement itself provides."
 },
 {
  "id": "C21",
  "title": "Publicity",
  "intent": "no press release or public comment without consent.",
  "body": "The Recipient will not issue, or allow anyone else to issue, a press release or public statement about the talks, the proposed deal, this document or the information shared, unless the Discloser has first agreed in writing."
 },
 {
  "id": "C22",
  "title": "Remedies",
  "intent": "money may not be enough, so injunctive relief is available and the Recipient cannot argue otherwise.",
  "body": "Each Party accepts that a breach of this Agreement could cause harm that damages cannot adequately repair. The Discloser may therefore seek an injunction, specific performance or other equitable relief, in addition to any other remedy. The Recipient will not argue in those proceedings that damages would be an adequate remedy. @@NOBOND@@ No bond or other security is required for an injunction."
 },
 {
  "id": "C23",
  "title": "Indemnity",
  "intent": "the Recipient covers the Discloser's losses from a breach, including through its Representatives.",
  "body": "The Recipient will defend and indemnify the Discloser, and hold it harmless, against all claims, liabilities, losses, damages (direct, indirect and consequential) and expenses, including reasonable legal fees, that the Discloser suffers as a result of a breach of this Agreement. This includes unauthorised use or disclosure of Confidential Information, and any careless or deliberate act or failure to act by the Recipient, its Representatives, or anyone to whom they pass Confidential Information."
 },
 {
  "id": "C24",
  "title": "Legal costs",
  "intent": "the winner in a dispute can recover its legal fees and court costs.",
  "body": "If the Parties end up in a dispute over what this Agreement covers, the winning Party may recover its reasonable legal fees and court costs from the other, in addition to any other relief it is given."
 },
 {
  "id": "C25",
  "title": "Jury waiver",
  "intent": "disputes are heard by a judge alone.",
  "body": "To the extent the law allows, each Party knowingly and voluntarily gives up any right to a jury trial in any proceeding arising from or connected with this Agreement, or with the relationship between the Parties, their affiliates, successors or assigns. This covers claims, counterclaims, cross-claims and third-party claims, whether based on contract, tort, statute or anything else. Each Party agrees that any such proceeding will be heard by a judge without a jury."
 },
 {
  "id": "C26",
  "title": "Governing law and courts",
  "intent": "one named law and one named court. The generator suggests, the user confirms and types the court.",
  "body": "This Agreement is governed by the laws of {{GOVERNING_LAW}}, without applying its conflict-of-laws rules. @@EXCL@@ The {{COURT_NAME}} sitting in {{COURT_LOCATION}} has exclusive jurisdiction over any dispute arising from or connected with this Agreement, and each Party irrevocably submits to it. @@NONEXCL@@ Each Party submits to the non-exclusive jurisdiction of the {{COURT_NAME}} sitting in {{COURT_LOCATION}}. @@ARB@@ Any dispute arising from or connected with this Agreement will be finally resolved by arbitration under {{ARB_RULES}}. The seat of arbitration is {{COURT_LOCATION}}, the language is English, and the tribunal has one arbitrator. Nothing in this clause stops a Party from asking any competent court for urgent injunctive relief to protect Confidential Information."
 },
 {
  "id": "C27",
  "title": "Notices",
  "intent": "notices in writing, by a method that proves delivery, effective on actual receipt.",
  "body": "A notice under this Agreement must be in writing. It must be delivered by hand, by registered or certified post with proof of delivery, or by an internationally recognised courier, to the address or email address in the signature block, or to any other address a Party has given in writing. A notice takes effect when it is actually received."
 },
 {
  "id": "C28",
  "title": "Survival",
  "intent": "duties that are meant to outlast the agreement do outlast it.",
  "body": "Obligations that by their nature are meant to continue after this Agreement ends, including confidentiality and non-use for the period in clause C15, and any indemnity under clause C23, remain in force after expiry or termination."
 },
 {
  "id": "C29",
  "title": "Entire agreement and changes",
  "intent": "this document is the whole deal on its subject, and changes need both signatures.",
  "body": "This Agreement is the whole agreement between the Parties on its subject matter and replaces all earlier discussions and understandings about it, written or oral. It can be changed, and a right under it can be waived, only in a signed writing that both Parties have signed and that says so expressly."
 },
 {
  "id": "C30",
  "title": "No waiver",
  "intent": "a delay is not a waiver.",
  "body": "A delay or failure to exercise a right under this Agreement is not a waiver of that right. Using a right once, or in part, does not stop a Party from using it again or in full."
 },
 {
  "id": "C31",
  "title": "Severability",
  "intent": "a bad clause falls out and the rest survives.",
  "body": "Should a court or authority find that any part of this Agreement conflicts with a law, regulation, rule, order or decree, the rest of the Agreement is not affected. The offending provision is treated as deleted, but only to the minimum extent needed to cure the breach."
 },
 {
  "id": "C32",
  "title": "Affiliates and successors",
  "intent": "binds successors and assigns, and the Parties' related companies.",
  "body": "This Agreement binds and benefits the Parties and their successors and permitted assigns. Each Party also confirms that it binds the subsidiaries and other related or affiliated entities that it now owns, or later owns, or has an interest in."
 },
 {
  "id": "C33",
  "title": "Assignment",
  "intent": "no transfer of rights or duties without consent, and a transfer does not release the transferor.",
  "body": "@@ONEWAY@@ The Recipient may not hand over, transfer or charge any of its rights or duties here to an outside party without the Discloser's prior written consent. @@MUTUAL@@ Neither Party may do so without the other's prior written consent. A permitted assignment does not release the assigning Party from its obligations. An assignment made in breach of this clause is void. \"Assignment\" includes any transfer or encumbrance of all or part of the rights or obligations under this Agreement."
 },
 {
  "id": "C34",
  "title": "Authority",
  "intent": "the signatory is allowed to sign.",
  "body": "Each Party confirms that it, and the person signing for it, has full authority to enter into this Agreement."
 },
 {
  "id": "C35",
  "title": "Counterparts and electronic signature",
  "intent": "separate signed copies together make one agreement, and e-signatures count.",
  "body": "This Agreement may be signed in separate counterparts, and together they make one agreement. Signatures sent electronically, or as scanned copies, are valid and binding."
 },
 {
  "id": "C36",
  "title": "Headings",
  "intent": "headings do not change the meaning.",
  "body": "Headings are for convenience only and do not affect how this Agreement is read."
 },
 {
  "id": "C37",
  "title": "Personal data",
  "intent": "if personal data is shared, the Recipient handles it lawfully, securely and only for the Purpose, and tells the Discloser quickly if it leaks.",
  "body": "Where Confidential Information includes personal data, the Recipient will:\n\n(a) use it only for the Purpose and in line with the Discloser's written instructions;\n(b) protect it with technical and organisational measures suited to the risk;\n(c) not transfer it to another country unless the transfer complies with the data protection law that applies;\n(d) tell the Discloser without undue delay, and within {{DATA_BREACH_HOURS|hours}} of becoming aware, of any breach of security affecting it;\n(e) help the Discloser answer requests from individuals and regulators; and\n(f) delete or return it when the Discloser asks, unless the law requires the Recipient to keep it.\n\nEach Party will comply with the data protection laws that apply to it, including {{DATA_LAWS}}. If the nature or volume of the data calls for it, the Parties will sign a separate data processing or data transfer agreement before any personal data is shared."
 },
 {
  "id": "C38",
  "title": "Non-solicitation",
  "intent": "do not poach the other side's people or clients using what you learned in the talks. Fair competition stays allowed.",
  "body": "For as long as this Agreement lasts, and for {{NONSOLICIT_MONTHS|months}} after it ends, @@MUTUAL@@ neither Party will, without the other's prior written consent, @@ONEWAY@@ the Recipient will not, without the Discloser's prior written consent:\n\n(a) actively solicit for employment or engagement any employee or contractor of the other Party whom it met or learned of through the Purpose; or\n(b) knowingly encourage any client or customer of the other Party, first identified to it through the Purpose, to end or reduce its dealings with that other Party.\n\nGeneral advertising that is not aimed at the other Party's people, and hiring someone who responds to it, is not a breach. This clause does not stop either Party from competing fairly."
 }
];
