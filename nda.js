/* NDA Playbook Generator: intake logic, clause assembly and export.
   Clause wording lives in clauses.js (generated from clause-library.md). */
(function () {
"use strict";

// Appears in every generated copy: preview, copied text, .TXT, .DOC footer and print.
var WATERMARK = "Generated with the NDA Playbook Generator by Sujana Koirala. Draft only, not legal advice.";

var $ = function (id) { return document.getElementById(id); };
var CL = {}; window.NDA_CLAUSES.forEach(function (c) { CL[c.id] = c; });

var CINFO = {
  NP: { n: "Nepal", law: "Nepal", region: "asia", data: "the Privacy Act, 2075 (2018) of Nepal" },
  IN: { n: "India", law: "India", region: "asia", data: "the Digital Personal Data Protection Act, 2023 of India" },
  US: { n: "the United States", law: "", region: "us", data: "the privacy and data protection laws that apply in the United States and in the relevant state" },
  UK: { n: "the United Kingdom", law: "England and Wales", region: "eu", data: "the UK GDPR and the Data Protection Act 2018" },
  SG: { n: "Singapore", law: "Singapore", region: "asia", data: "the Personal Data Protection Act 2012 of Singapore" },
  AE: { n: "the United Arab Emirates", law: "the United Arab Emirates", region: "asia", data: "Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data of the United Arab Emirates" },
  EU: { n: "", law: "", region: "eu", data: "Regulation (EU) 2016/679 (the GDPR) and applicable national law" },
  OT: { n: "", law: "", region: "other", data: "" }
};
var COUNTRY_LABELS = [["NP", "Nepal"], ["IN", "India"], ["US", "United States"], ["UK", "United Kingdom"], ["SG", "Singapore"], ["AE", "United Arab Emirates"], ["EU", "European Union member state"], ["OT", "Other country"]];
var LAWS = ["Nepal", "India", "England and Wales", "Singapore", "the United Arab Emirates", "the State of New York", "the State of Delaware", "the State of California", "the State of Illinois"];

var EXISTING_MSG = "You already work together, so a separate NDA is usually the wrong tool. Draw up a contract instead, or amend the one you have, and put confidentiality in it. A later standalone NDA can clash with the contract's own terms, and its Entire Agreement clause would replace earlier understandings on this subject. Use this draft only as a stopgap until the contract is signed. The contract should cover: scope of work, confidentiality (these clauses can be reused), ownership of work product, data protection, fees and term, liability, and governing law and courts.";

var STAGE_PURPOSE = {
  explore: "explore a possible collaboration or business relationship",
  dd: "carry out due diligence on a possible transaction",
  negotiate: "negotiate the terms of a possible agreement",
  existing: "review and carry out their existing business relationship"
};

var TERMS = [
  { k: "BREACH_NOTICE_DAYS", label: "Report a leak within (business days)", def: 5, min: 1, max: 30, lo: 2, hi: 10, unit: "business days",
    hint: "Shorter protects the Discloser. A Recipient should accept 2 to 3 days only if it has an incident process." },
  { k: "COMPELLED_NOTICE_DAYS", label: "Report a legal demand within (business days)", def: 5, min: 1, max: 30, lo: 2, hi: 10, unit: "business days",
    hint: "Real test is speed, because the Discloser needs time to resist. Below 2 days is hard to meet." },
  { k: "CONF_YEARS", label: "Secrecy lasts (years)", def: 5, min: 1, max: 25, lo: 2, hi: 7, unit: "years",
    hint: "Trade secrets stay protected for as long as they are trade secrets. Resist 'forever' for ordinary information." },
  { k: "TERM_YEARS", label: "Agreement runs for (years)", def: 2, min: 1, max: 10, lo: 1, hi: 3, unit: "years",
    hint: "A short term with a longer secrecy period is common. Extend only if talks may run long." },
  { k: "NONCIRC_TAIL_MONTHS", label: "Non-circumvention continues after the term (months)", def: 12, min: 1, max: 60, lo: 6, hi: 24, unit: "months", when: "noncirc",
    hint: "Push back on anything past 24 months. Courts look hard at long restraints." },
  { k: "NONSOLICIT_MONTHS", label: "Non-solicitation lasts after the term (months)", def: 12, min: 1, max: 36, lo: 6, hi: 12, unit: "months", when: "nonsol",
    hint: "Courts are reluctant to enforce more than 12 months. Offer to narrow the scope before you extend the time." },
  { k: "DATA_BREACH_HOURS", label: "Report a personal data breach within (hours)", def: 48, min: 1, max: 168, lo: 24, hi: 72, unit: "hours", when: "data",
    hint: "Regulators often work to 72 hours, so the Discloser needs to hear sooner. 24 to 72 is the usual band." }
];

var OPTS = [
  { k: "nonsol", label: "Non-solicitation of staff and clients", def: function (S) { return S.sector === "yes"; } },
  { k: "noncirc", label: "Non-circumvention (include if either party wants it)", def: function () { return false; } },
  { k: "identity", label: "Keep the identity of the Discloser's people confidential", def: function (S) { return S.role === "discloser"; } },
  { k: "nocommit", label: "No commitment until a definitive agreement is signed", def: function (S) { return S.mode === "ONEWAY"; } },
  { k: "publicity", label: "No press releases or public comment", def: function () { return true; } },
  { k: "strict", label: "Strict standard of care (high degree of care)", def: function (S) { return S.role === "discloser"; } },
  { k: "lenders", label: "Allow sharing with lenders and shareholders", def: function () { return false; } },
  { k: "affil", label: "Discloser's affiliates count as the Discloser", def: function (S) { return S.role === "discloser"; } },
  { k: "nobond", label: "No bond needed for an injunction", def: function (S) { return S.role === "discloser"; } },
  { k: "indemnity", label: "Recipient indemnifies the Discloser", def: function (S) { return S.role === "discloser"; } },
  { k: "costs", label: "Winner recovers legal fees and court costs", def: function (S) { return S.role === "discloser"; } }
];

var ORDER = ["C01", "C02", "C03", "C04", "C05", "C06", "C07", "C08", "C37", "C09", "C10", "C11", "C12", "C38", "C13", "C14", "C15", "C16", "C17", "C18", "C19", "C20", "C21", "C22", "C23", "C24", "C25", "C26", "C27", "C28", "C29", "C30", "C31", "C32", "C33", "C34", "C35", "C36"];

var BLANK_LABEL = {
  EFFECTIVE_DATE: "Effective date", PARTY_A_NAME: "Party A name", PARTY_B_NAME: "Party B name", PURPOSE: "Purpose",
  GOVERNING_LAW: "Governing law", COURT_NAME: "Court", COURT_LOCATION: "Court location", ARB_RULES: "Arbitration rules", DATA_LAWS: "Data law"
};

// ---------- small helpers ----------
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
  if (n < 200) return "one hundred" + (n % 100 ? " and " + words(n % 100) : "");
  return String(n);
}
function unitOf(n, u) { if (n !== 1) return u; return { "business days": "business day", years: "year", months: "month", hours: "hour" }[u] || u; }
function radio(name) { var e = document.querySelector('input[name="' + name + '"]:checked'); return e ? e.value : ""; }
function fmtDate(iso) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); if (!m) return "";
  var mn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return parseInt(m[3], 10) + " " + mn[parseInt(m[2], 10) - 1] + " " + m[1];
}
function listJoin(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }

// ---------- reading the form ----------
function readParty(p) {
  return { type: radio(p + "Type"), cc: $(p + "Cc").value, cn: $(p + "Cn").value.trim(), name: $(p + "Name").value.trim(), addr: $(p + "Addr").value.trim(), ent: $(p + "Ent").value.trim(), signer: $(p + "Signer").value.trim(), title: $(p + "Title").value.trim() };
}
function countryName(p) {
  if (p.cc === "EU" || p.cc === "OT") return p.cn;
  return CINFO[p.cc].n;
}
function readState() {
  var S = { me: readParty("me"), th: readParty("th") };
  S.share = radio("share");
  S.strategy = radio("strategy") || "home";
  S.mode = S.share === "both" ? "MUTUAL" : "ONEWAY";
  S.role = S.share === "me" ? "discloser" : S.share === "them" ? "recipient" : "both";
  S.stage = $("stage").value; S.already = $("already").checked;
  S.purpose = $("purpose").value.trim();
  S.data = radio("data"); S.sector = radio("sector");
  S.eff = $("effDate").value;
  S.forum = $("forum").value;
  S.lawSel = $("lawSel").value; S.lawCustom = $("lawCustom").value.trim();
  S.law = S.lawSel === "__custom" ? S.lawCustom : S.lawSel;
  S.courtName = $("courtName").value.trim(); S.courtLoc = $("courtLoc").value.trim(); S.arbRules = $("arbRules").value.trim();
  S.A = S.share === "them" ? S.th : S.me;
  S.B = S.share === "them" ? S.me : S.th;
  S.opts = {};
  OPTS.forEach(function (o) { S.opts[o.k] = $("opt_" + o.k).checked; });
  S.terms = {};
  TERMS.forEach(function (t) {
    var def = t.def;
    var custom = document.querySelector('input[name="tm_' + t.k + '"]:checked').value === "custom";
    var raw = $("tn_" + t.k).value.trim(), v = def, ok = true;
    if (custom) {
      var n = Number(raw);
      if (raw !== "" && isFinite(n) && Math.floor(n) === n && n >= t.min && n <= t.max) v = n; else ok = false;
    }
    S.terms[t.k] = { v: v, def: def, custom: custom, ok: ok, t: t };
  });
  S.confStart = $("confStart").value;
  return S;
}
function isUSLaw(law) { return /^the State of /i.test(law || ""); }

// ---------- suggestions ----------
function suggest(S) {
  var a = S.me, b = S.th;
  var sameCountry = a.cc === b.cc && ((a.cc !== "EU" && a.cc !== "OT") || (a.cn && a.cn.toLowerCase() === b.cn.toLowerCase()));
  if (sameCountry) {
    var c = CINFO[a.cc];
    var nm = countryName(a) || "the same country";
    return { cross: false, sel: c.law || "__custom", forum: "EXCL", reason: "You are both based in " + nm + ", so keep it domestic: local law and local courts are the simplest and cheapest to enforce." + (c.law ? "" : " Type the state or country law below.") };
  }
  var h = CINFO[a.cc];
  var home = { sel: h.law || "__custom", forum: "EXCL",
    label: "Push your home country: " + (h.law ? "the laws of " + h.law : "your own law") + ", with courts in your country.",
    reason: "Your opening position. Your own law and courts are cheapest and most familiar for you, and the other side will probably ask for theirs. A court judgment may need a second action to enforce in the other country, so keep neutral arbitration as your fallback." + (h.law ? "" : " Type your home law below.") };
  var nl = (CINFO[a.cc].region === "asia" && CINFO[b.cc].region === "asia") ? "Singapore" : "England and Wales";
  var seat = nl === "Singapore" ? "Singapore" : "London", rules = nl === "Singapore" ? "the SIAC Rules" : "the LCIA Rules";
  var neu = { sel: nl, forum: "ARB", seat: seat, rules: rules,
    label: "Neutral arbitration: the laws of " + nl + ", seated in " + seat + ".",
    reason: "Your fallback if they refuse your home country. Neither side's home law is fair to both, and an arbitral award is generally easier to enforce across borders than a court judgment, because most countries in this list are parties to the New York Convention. Confirm that for the other side's country." };
  var pick = S.strategy === "neutral" ? neu : home;
  return { cross: true, home: home, neutral: neu, sel: pick.sel, forum: pick.forum, seat: pick.seat, rules: pick.rules, reason: pick.reason };
}

// ---------- assembling the agreement ----------
function descriptor(p, S, blanks) {
  if (p.type === "individual") return "an individual residing at " + (p.addr || mark("Address", blanks));
  var cn = countryName(p) || mark("Country", blanks);
  return "a " + (p.ent || "company") + " incorporated under the laws of " + cn + " with its registered office at " + (p.addr || mark("Registered office", blanks));
}
function mark(label, blanks) { blanks.push(label); return "[" + label + "]"; }

function dataLaws(S) {
  var out = [];
  [S.me, S.th].forEach(function (p) {
    var d = CINFO[p.cc].data;
    if (p.cc === "OT") d = p.cn ? "the data protection law that applies in " + p.cn : "";
    if (d && out.indexOf(d) < 0) out.push(d);
  });
  return out.length ? listJoin(out) : "";
}

function included(id, S) {
  var o = S.opts;
  switch (id) {
    case "C06": return o.identity;
    case "C12": return o.noncirc;
    case "C18": return S.mode === "MUTUAL";
    case "C20": return o.nocommit;
    case "C21": return o.publicity;
    case "C23": return o.indemnity;
    case "C24": return o.costs;
    case "C25": return isUSLaw(S.law) && S.forum !== "ARB";
    case "C37": return S.data !== "none";
    case "C38": return o.nonsol;
    default: return true;
  }
}
function allowedTags(S) {
  var a = {};
  a[S.mode] = 1;
  a[S.mode === "MUTUAL" ? "NC_MUTUAL" : "NC_ONEWAY"] = 1;
  a[S.opts.strict ? "CARE_STRICT" : "CARE_STD"] = 1;
  if (S.opts.lenders) a.LENDERS = 1;
  if (S.opts.nobond) a.NOBOND = 1;
  if (S.opts.affil) a.AFFIL = 1;
  if (S.data !== "none") a.DATA = 1;
  if (S.already) a.PRIOR = 1;
  a[S.forum] = 1;
  return a;
}
function pick(text, allowed) {
  var parts = text.split(/@@([A-Z_]+)@@/), out = parts[0], keep = true;
  for (var i = 1; i < parts.length; i += 2) { keep = !!allowed[parts[i]]; if (keep) out += parts[i + 1]; }
  return out;
}

function build(S) {
  var blanks = [];
  var vals = {
    EFFECTIVE_DATE: fmtDate(S.eff) || mark("Effective date", blanks),
    PARTY_A_NAME: S.A.name || mark("Party A name", blanks),
    PARTY_B_NAME: S.B.name || mark("Party B name", blanks),
    PARTY_A_DESCRIPTOR: descriptor(S.A, S, blanks),
    PARTY_B_DESCRIPTOR: descriptor(S.B, S, blanks),
    PARTY_A_SHORT: "Party A", PARTY_B_SHORT: "Party B",
    PURPOSE: S.purpose || STAGE_PURPOSE[S.stage],
    GOVERNING_LAW: S.law || mark("Governing law", blanks),
    COURT_NAME: S.courtName || mark("Court", blanks),
    COURT_LOCATION: S.courtLoc || mark(S.forum === "ARB" ? "Seat of arbitration" : "Court location", blanks),
    ARB_RULES: S.arbRules || mark("Arbitration rules", blanks),
    DATA_LAWS: dataLaws(S) || mark("Data law", blanks),
    CONF_START: S.confStart === "term" ? "the end of the term of this Agreement" : "the Effective Date"
  };
  var allowed = allowedTags(S);
  var ids = ORDER.filter(function (id) { return included(id, S); });
  var num = {}; var n = 0;
  ids.forEach(function (id) { if (id !== "C01") num[id] = ++n; });

  function fill(text) {
    text = text.replace(/\{\{([A-Z_]+)\|([a-z ]+)\}\}/g, function (m, k, u) {
      var t = S.terms[k]; if (!t) return m;
      return words(t.v) + " (" + t.v + ") " + unitOf(t.v, u);
    });
    return text.replace(/\{\{([A-Z_]+)\}\}/g, function (m, k) { return vals[k] !== undefined ? vals[k] : m; });
  }
  var blocks = [];
  blocks.push({ t: "title", s: S.mode === "MUTUAL" ? "MUTUAL NON-DISCLOSURE AGREEMENT" : "NON-DISCLOSURE AGREEMENT (ONE-WAY)" });
  blocks.push({ t: "note", s: "Draft for review. Not legal advice." });
  var whyList = [];
  ids.forEach(function (id) {
    var c = CL[id];
    var body = pick(c.body, allowed);
    if (!S.opts.indemnity) body = body.replace(", and any indemnity under clause C23,", ",");
    body = fill(body);
    body = body.replace(/clause (C\d\d)/g, function (m, r) { return "clause " + (num[r] || "?"); });
    body = body.replace(/\s+([.,;])/g, "$1").replace(/ {2,}/g, " ").replace(/,\s*,/g, ",");
    blocks.push({ t: "h", s: id === "C01" ? "Parties" : num[id] + ". " + c.title });
    body.split("\n").forEach(function (line) {
      line = line.trim(); if (!line) return;
      blocks.push({ t: /^(\([a-z]\) |\d\. )/.test(line) ? "li" : "p", s: line });
    });
    whyList.push({ id: id, n: id === "C01" ? "" : num[id] + ". ", title: id === "C01" ? "Parties" : c.title, intent: c.intent });
  });
  // signature blocks
  blocks.push({ t: "sigh", s: "Signed by the Parties on the Effective Date." });
  [[S.A, "Party A", S.mode === "ONEWAY" ? " (Discloser)" : ""], [S.B, "Party B", S.mode === "ONEWAY" ? " (Recipient)" : ""]].forEach(function (x) {
    var p = x[0];
    var nm = p.name || "[" + x[1] + " name]";
    var signer = p.signer || (p.type === "individual" ? (p.name || "[Signatory name]") : "[Signatory name]");
    blocks.push({ t: "sig", s: nm + " - " + x[1] + x[2] });
    blocks.push({ t: "p", s: "Name: " + signer + "      Title: " + (p.title || (p.type === "individual" ? "N/A" : "[Title]")) });
    blocks.push({ t: "p", s: "Signature: ______________________      Date: ______________" });
    blocks.push({ t: "p", s: "Email: ______________________      Address: ______________________" });
  });
  return { blocks: blocks, blanks: blanks, ids: ids, num: num, why: whyList };
}

// ---------- reasons and flags ----------
function reasonFor(id, S) {
  var m = {
    C06: "Optional. Pre-selected when you are the Discloser, because it protects who you work with.",
    C12: "Included because one party wants non-circumvention.",
    C18: "Mutual only. Each side keeps what it creates and what it already owned.",
    C20: "Optional. Stops either side being tied to the deal before a signed agreement.",
    C23: "Optional. Pre-selected only when you are the Discloser. A Recipient should resist it or cap it.",
    C24: "Optional. Pre-selected only when you are the Discloser.",
    C25: "Added because the governing law is a US state and disputes go to court.",
    C37: "Included because you said personal data will be shared.",
    C38: "Included because you chose non-solicitation, which is the default when the other side works in your sector."
  };
  return m[id] || "";
}

function flags(S, B) {
  var f = [];
  function add(level, text) { f.push({ level: level, text: text }); }
  var modeText = S.mode === "MUTUAL" ? "Mutual NDA. Each side is a Discloser when it shares and a Recipient when it receives."
    : "One-way NDA. Party A (" + (S.A.name || "to be named") + ") is the Discloser. Party B (" + (S.B.name || "to be named") + ") is the Recipient.";
  add("info", modeText);
  if (S.role === "recipient") add("warn", "You are the Recipient. Clauses that favour the Discloser (indemnity, legal costs, strict care, no bond, affiliates) are off by default. Expect the other side to ask for them. Decide in advance what you will trade.");
  if (S.me.cc !== S.th.cc || ((S.me.cc === "EU" || S.me.cc === "OT") && S.me.cn.toLowerCase() !== S.th.cn.toLowerCase())) {
    add("warn", "Cross-border deal. " + (S.forum === "ARB" ? "Arbitration helps: an award is generally easier to enforce abroad than a court judgment." : "A court judgment from one country can be hard to enforce in another. If they refuse your home country, fall back to neutral arbitration."));
  }
  if (S.me.type === "individual" || S.th.type === "individual") add("info", "An individual signs for themselves and carries personal liability. Check identity and address before you rely on the signature.");
  if (S.me.type === "entity" || S.th.type === "entity") add("info", "For a company, check the signatory's authority. The Authority clause is only a promise. Ask for a board resolution or authority letter on a large deal.");
  if (S.data !== "none") {
    var any = [S.me.cc, S.th.cc].some(function (c) { return c === "EU" || c === "UK"; });
    add("warn", "Personal data is in scope. The draft names: " + (dataLaws(S) || "the law that applies") + ". " + (any ? "A UK or EU party is involved, so transfers to another country need a valid transfer mechanism. " : "") + "A separate data processing or transfer agreement may be needed before data moves.");
  }
  if (S.opts.nonsol) {
    var note = "Non-solicitation: enforceability varies by country. Keep it narrow and short.";
    if (S.law === "India") note = "Non-solicitation under Indian law: restraints on trade after the contract ends are generally void under section 27 of the Contract Act, 1872. Keep the covenant tied to the term. Verify before relying on it.";
    else if (S.law === "the State of California") note = "Non-solicitation under California law: California voids most employee non-solicits and non-competes (Business and Professions Code section 16600). Verify before relying on it.";
    else if (S.law === "England and Wales") note = "Non-solicitation under the law of England and Wales: courts enforce only what protects a legitimate business interest. 12 months is a common ceiling. Verify before relying on it.";
    else if (S.law === "Nepal") note = "Non-solicitation under Nepali law: I could not confirm case law on this, so treat enforceability as uncertain and keep it narrow. Verify locally.";
    add("warn", note);
    if (S.sector === "yes" && S.mode === "MUTUAL") add("info", "You are in the same sector and sharing both ways. Share less, and consider limiting access to a small named team.");
  }
  if (S.opts.noncirc) add("info", "Non-circumvention is included. It stops one side going around the other to deal with people it introduced. Check that the carve-out for existing relationships fits your case.");
  if (isUSLaw(S.law) && S.forum !== "ARB") add("info", "A jury-trial waiver was added because the governing law is a US state. It does not apply outside the United States.");
  if (S.stage === "existing") {
    add("warn", EXISTING_MSG);
  }
  if (S.already) add("info", "Earlier disclosures are covered by a sentence added to the definition. Consider setting the Effective Date to the day you first shared.");
  if (S.forum === "ARB") add("info", "Arbitration awards are generally easier to enforce across borders than court judgments. Most of the countries listed here are parties to the New York Convention. Confirm for your counterparty's country.");
  TERMS.forEach(function (t) {
    var x = S.terms[t.k];
    if (!rowVisible(t, S)) return;
    if (x.custom && !x.ok) add("warn", t.label + ": enter a whole number from " + t.min + " to " + t.max + ". The default is used until you do.");
    else if (x.v < t.lo || x.v > t.hi) add("warn", t.label + ": " + x.v + " is outside the usual range of " + t.lo + " to " + t.hi + ". " + t.hint);
  });
  if (B.blanks.length) {
    var uniq = B.blanks.filter(function (x, i, a) { return a.indexOf(x) === i; });
    add("warn", B.blanks.length + " detail(s) are still blank: " + uniq.join(", ") + ".");
  }
  return f;
}
function rowVisible(t, S) {
  if (!t.when) return true;
  if (t.when === "noncirc") return S.opts.noncirc;
  if (t.when === "nonsol") return S.opts.nonsol;
  if (t.when === "data") return S.data !== "none";
  return true;
}

// ---------- rendering ----------
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function withBlanks(parent, s) {
  s.split(/(\[[^\]]+\])/).forEach(function (part) {
    if (/^\[[^\]]+\]$/.test(part)) { var m = el("mark", "blank", part); parent.appendChild(m); } else if (part) parent.appendChild(document.createTextNode(part));
  });
}
function renderDoc(B) {
  var pane = $("paneDoc"); pane.textContent = "";
  B.blocks.forEach(function (b) {
    var e;
    if (b.t === "title") { e = el("h2"); e.textContent = b.s; }
    else if (b.t === "note") { e = el("p", "note", b.s); }
    else if (b.t === "h") { e = el("h3"); e.textContent = b.s; }
    else if (b.t === "sigh" || b.t === "sig") { e = el("p", "sig"); withBlanks(e, b.s); }
    else { e = el("p", b.t === "li" ? "li" : ""); withBlanks(e, b.s); }
    pane.appendChild(e);
  });
  var wm = el("p", "wm", WATERMARK); wm.setAttribute("data-wm", "1");
  pane.appendChild(wm);
}
function renderWhy(B, S) {
  var pane = $("paneWhy"); pane.textContent = "";
  var intro = el("p", "hint", S.mode === "MUTUAL" ? "Each clause, what it is for, and why it is in this draft." : "Each clause, what it is for, and why it is in this draft. Party A is the Discloser.");
  pane.appendChild(intro);
  B.why.forEach(function (w) {
    pane.appendChild(el("h3", "", w.n + w.title));
    pane.appendChild(el("p", "i", w.intent));
    var r = reasonFor(w.id, S); if (r) pane.appendChild(el("p", "r", r));
  });
}
function renderFlags(S, B) {
  var pane = $("paneFlags"); pane.textContent = "";
  pane.appendChild(el("h3", "", "Flags"));
  flags(S, B).forEach(function (x) { pane.appendChild(el("div", "flag " + (x.level === "warn" ? "warn" : ""), x.text)); });
  pane.appendChild(el("h3", "", "Playbook for the numbers"));
  pane.appendChild(el("p", "hint", "Standard is the default. Fallback is the range you can usually agree to. If a number falls outside the range, the last column says what to do."));
  var tb = el("table"), th = el("tr");
  ["Term", "Your value", "Standard", "Fallback range", "If they push back"].forEach(function (h) { th.appendChild(el("th", "", h)); });
  tb.appendChild(th);
  TERMS.forEach(function (t) {
    if (!rowVisible(t, S)) return;
    var x = S.terms[t.k], tr = el("tr");
    [t.label, x.v + (x.custom && x.ok ? " (your choice)" : " (default)"), String(x.def), t.lo + " to " + t.hi, t.hint].forEach(function (c) { tr.appendChild(el("td", "", c)); });
    tb.appendChild(tr);
  });
  pane.appendChild(tb);
}

// ---------- exports ----------
function toText(B) {
  var out = [];
  B.blocks.forEach(function (b) {
    if (b.t === "title") out.push(b.s, "");
    else if (b.t === "h") out.push("", b.s);
    else if (b.t === "li") out.push("    " + b.s);
    else if (b.t === "sig" || b.t === "sigh") out.push("", b.s);
    else out.push(b.s);
  });
  out.push("", "----", WATERMARK);
  return out.join("\n");
}
function toDocHtml(B) {
  var h = "";
  B.blocks.forEach(function (b) {
    if (b.t === "title") h += '<p style="text-align:center;font-size:15pt"><b>' + esc(b.s) + "</b></p>";
    else if (b.t === "note") h += '<p style="text-align:center;font-size:9pt;color:#666"><i>' + esc(b.s) + "</i></p>";
    else if (b.t === "h") h += '<p style="margin-top:12pt"><b>' + esc(b.s) + "</b></p>";
    else if (b.t === "sig" || b.t === "sigh") h += '<p style="margin-top:12pt"><b>' + esc(b.s) + "</b></p>";
    else if (b.t === "li") h += '<p style="margin-left:24pt">' + esc(b.s) + "</p>";
    else h += "<p>" + esc(b.s) + "</p>";
  });
  return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>NDA</title>' +
    "<style>@page Section1{size:21cm 29.7cm;margin:2.2cm;mso-footer:f1;}div.Section1{page:Section1}body{font-family:Calibri,Arial,sans-serif;font-size:11pt}p{margin:4pt 0}p.MsoFooter{text-align:center;font-size:8pt;color:#666}</style></head><body><div class=Section1>" + h + "</div>" +
    "<div style='mso-element:footer' id=f1><p class=MsoFooter>" + esc(WATERMARK) + "</p></div></body></html>";
}
function download(name, mime, data) {
  var blob = new Blob(["\ufeff" + data], { type: mime });
  var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function say(msg) { var s = $("status"); s.textContent = msg; setTimeout(function () { if (s.textContent === msg) s.textContent = ""; }, 3500); }

// ---------- form wiring ----------
var CUR = null;
function buildStaticUI() {
  ["me", "th"].forEach(function (p) {
    var sel = $(p + "Cc");
    COUNTRY_LABELS.forEach(function (c) { var o = document.createElement("option"); o.value = c[0]; o.textContent = c[1]; sel.appendChild(o); });
  });
  $("thCc").value = "US";
  var ls = $("lawSel");
  LAWS.forEach(function (l) { var o = document.createElement("option"); o.value = l; o.textContent = l.replace(/^the /, "").replace(/^State of/, "State of"); ls.appendChild(o); });
  var oc = document.createElement("option"); oc.value = "__custom"; oc.textContent = "Other (type it)"; ls.appendChild(oc);
  var tw = $("terms");
  TERMS.forEach(function (t) {
    var d = el("div", "term"); d.id = "trow_" + t.k;
    d.appendChild(el("div", "t", t.label));
    var c = el("div", "ctl");
    var l1 = el("label", "inline"); l1.style.fontWeight = "400";
    var r1 = document.createElement("input"); r1.type = "radio"; r1.name = "tm_" + t.k; r1.value = "default"; r1.checked = true;
    var s1 = el("span", "", "Use default: "); var sv = el("b", "", ""); sv.id = "tdef_" + t.k; l1.appendChild(r1); l1.appendChild(s1); l1.appendChild(sv);
    var l2 = el("label", "inline"); l2.style.fontWeight = "400";
    var r2 = document.createElement("input"); r2.type = "radio"; r2.name = "tm_" + t.k; r2.value = "custom";
    var n = document.createElement("input"); n.type = "number"; n.id = "tn_" + t.k; n.min = t.min; n.max = t.max; n.step = 1; n.setAttribute("aria-label", t.label + " custom value"); n.disabled = true;
    l2.appendChild(r2); l2.appendChild(el("span", "", "Set my own: ")); l2.appendChild(n);
    c.appendChild(l1); c.appendChild(l2); d.appendChild(c);
    d.appendChild(el("p", "hint", "Usual range " + t.lo + " to " + t.hi + ". " + t.hint));
    var er = el("div", "err"); er.id = "terr_" + t.k; d.appendChild(er);
    tw.appendChild(d);
    r1.addEventListener("change", function () { n.disabled = true; update(); });
    r2.addEventListener("change", function () { n.disabled = false; n.focus(); update(); });
  });
  var cs = el("div", "term"); cs.id = "trow_CONFSTART";
  cs.appendChild(el("div", "t", "Secrecy period starts from"));
  var sel2 = document.createElement("select"); sel2.id = "confStart"; sel2.setAttribute("aria-label", "Secrecy period starts from");
  [["effective", "The effective date"], ["term", "The end of the agreement term"]].forEach(function (x) { var o = document.createElement("option"); o.value = x[0]; o.textContent = x[1]; sel2.appendChild(o); });
  cs.appendChild(sel2);
  cs.appendChild(el("p", "hint", "Default is the effective date, the same for mutual and one-way. Starting at the end of the term protects the Discloser for longer."));
  tw.insertBefore(cs, $("trow_TERM_YEARS").nextSibling);
  var ow = $("opts");
  OPTS.forEach(function (o) {
    var l = el("label", "inline"); l.style.display = "flex"; l.style.fontWeight = "400";
    var c = document.createElement("input"); c.type = "checkbox"; c.id = "opt_" + o.k;
    c.addEventListener("change", function () { c.dataset.touched = "1"; update(); });
    l.appendChild(c); l.appendChild(document.createTextNode(" " + o.label)); ow.appendChild(l);
  });
  $("opts").appendChild(el("p", "hint", "Boxes tick themselves from your answers and your role. Change any of them and your choice is kept."));
}

var lawTouched = false, forumTouched = false, confTouched = false;
function applyDefaults(S) {
  OPTS.forEach(function (o) { var c = $("opt_" + o.k); if (!c.dataset.touched) c.checked = !!o.def(S); });
  if (!confTouched) $("confStart").value = "effective";
  TERMS.forEach(function (t) {
    var def = t.def;
    $("tdef_" + t.k).textContent = def + " " + unitOf(def, t.unit);
  });
}

function update() {
  var S = readState();
  // roles and defaults can change what the checkboxes show, so apply then re-read
  applyDefaults(S);
  var sg = suggest(S);
  if (!lawTouched) $("lawSel").value = sg.sel;
  if (!forumTouched) {
    $("forum").value = sg.forum;
    ["courtLoc", "arbRules"].forEach(function (id) {
      var e = $(id), want = id === "courtLoc" ? sg.seat : sg.rules;
      if (sg.forum === "ARB" && want && (!e.value || e.dataset.auto)) { e.value = want; e.dataset.auto = "1"; }
      else if (sg.forum !== "ARB" && e.dataset.auto) { e.value = ""; delete e.dataset.auto; }
    });
  }
  S = readState();
  $("lawCustomWrap").hidden = S.lawSel !== "__custom";
  $("arbWrap").hidden = S.forum !== "ARB";
  $("courtName").parentElement.hidden = S.forum === "ARB";
  $("courtLocLbl").textContent = S.forum === "ARB" ? "Seat of arbitration" : "Location of the court";
  $("courtNameLbl").textContent = "Court (you type it, without 'the')";
  var fm = { EXCL: "courts with exclusive jurisdiction", NONEXCL: "courts with non-exclusive jurisdiction", ARB: "arbitration" };
  if (sg.cross) $("sugg").textContent = "You are based in different countries. Two sound options. A: " + sg.home.label + " B: " + sg.neutral.label + " Selected: " + (S.strategy === "neutral" ? "B" : "A") + ". " + sg.reason;
  else $("sugg").textContent = "Suggestion: " + (sg.sel === "__custom" ? "type the governing law" : "the laws of " + sg.sel) + ", " + fm[sg.forum] + ". " + sg.reason;
  $("stratWrap").hidden = !sg.cross;
  $("meCnWrap").hidden = !(S.me.cc === "EU" || S.me.cc === "OT");
  $("thCnWrap").hidden = !(S.th.cc === "EU" || S.th.cc === "OT");
  $("meEntWrap").hidden = S.me.type === "individual";
  $("thEntWrap").hidden = S.th.type === "individual";
  $("modeHint").textContent = S.share === "me" ? "One-way NDA. You are Party A, the Discloser. The other side is Party B, the Recipient."
    : S.share === "them" ? "One-way NDA. The other side is Party A, the Discloser. You are Party B, the Recipient."
    : "Mutual NDA. You are Party A and the other side is Party B. Each of you is a Discloser when you share and a Recipient when you receive.";
  $("purpose").placeholder = STAGE_PURPOSE[S.stage];
  $("existingBanner").hidden = S.stage !== "existing";
  $("outBanner").hidden = S.stage !== "existing";
  $("existingBanner").textContent = EXISTING_MSG;
  $("outBanner").textContent = "Suggestion: " + EXISTING_MSG;
  TERMS.forEach(function (t) {
    $("trow_" + t.k).hidden = !rowVisible(t, S);
    var x = S.terms[t.k]; $("terr_" + t.k).textContent = (x.custom && !x.ok) ? "Enter a whole number from " + t.min + " to " + t.max + ". The default is used until you do." : "";
  });
  var B = build(S);
  CUR = { S: S, B: B };
  renderDoc(B); renderWhy(B, S); renderFlags(S, B);
}

function show(tab) {
  [["tabDoc", "paneDoc"], ["tabWhy", "paneWhy"], ["tabFlags", "paneFlags"]].forEach(function (x) {
    var on = x[0] === tab; $(x[0]).setAttribute("aria-selected", on ? "true" : "false"); $(x[1]).hidden = !on;
  });
}

function init() {
  buildStaticUI();
  document.querySelectorAll("#intake input, #intake select, #intake textarea").forEach(function (e) {
    var ev = (e.type === "text" || e.type === "number" || e.tagName === "TEXTAREA") ? "input" : "change";
    e.addEventListener(ev, function () {
      if (e.id === "lawSel" || e.id === "lawCustom") lawTouched = true;
      if (e.id === "forum") forumTouched = true;
      if (e.name === "strategy") { lawTouched = false; forumTouched = false; }
      if (e.id === "courtLoc" || e.id === "arbRules") delete e.dataset.auto;
      if (e.id === "confStart") confTouched = true;
      update();
    });
  });
  $("useSugg").addEventListener("click", function () { lawTouched = false; forumTouched = false; update(); });
  $("resetAll").addEventListener("click", function () { location.reload(); });
  $("tabDoc").addEventListener("click", function () { show("tabDoc"); });
  $("tabWhy").addEventListener("click", function () { show("tabWhy"); });
  $("tabFlags").addEventListener("click", function () { show("tabFlags"); });
  $("bCopy").addEventListener("click", function () {
    var t = toText(CUR.B);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say("Copied."); }, function () { say("Copy was blocked. Use Download instead."); });
    else say("Copy is not available here. Use Download instead.");
  });
  $("bDoc").addEventListener("click", function () { download(CUR.S.mode === "MUTUAL" ? "NDA_mutual.doc" : "NDA_one-way.doc", "application/msword", toDocHtml(CUR.B)); say("Downloaded."); });
  $("bTxt").addEventListener("click", function () { download(CUR.S.mode === "MUTUAL" ? "NDA_mutual.txt" : "NDA_one-way.txt", "text/plain;charset=utf-8", toText(CUR.B)); say("Downloaded."); });
  $("bPrint").addEventListener("click", function () { show("tabDoc"); window.print(); });
  update();
}
window.NDA_TEST = { readState: readState, build: build, toText: function () { return toText(CUR.B); }, toDocHtml: function () { return toDocHtml(CUR.B); }, update: update, WATERMARK: WATERMARK };
init();
})();
