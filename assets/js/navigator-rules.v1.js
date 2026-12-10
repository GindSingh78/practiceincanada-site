/*
 * Practice in Canada: Eligibility Navigator rules
 * ------------------------------------------------
 * RULES_VERSION: 1.0.1-draft
 * LAST_REVIEWED: 2026-12-09 (desk research against official websites, NOT reviewed by a licensing expert)
 * STATUS: draft. Must be reviewed and signed off by a physician licensing subject-matter expert before launch.
 *
 * This file is the single source of truth for the navigator's logic. Change rules here only,
 * bump RULES_VERSION, update LAST_REVIEWED and record the change in the CHANGELOG below.
 * The navigator runs entirely in the browser. It does not submit or store any answers.
 *
 * Official sources used (checked December 2026):
 *  - CPSBC bylaw update, effective July 6, 2026: https://www.cpsbc.ca/news/cpsbc-bylaws-updated-1
 *  - CPSBC FAQ, updated bylaws: https://www.cpsbc.ca/files/pdf/CPSBC-FAQ-Licensure-Eligibility-Requirements-Bylaws.pdf
 *  - CPSBC licence classes for internationally trained physicians: https://www.cpsbc.ca/licensees/licensing/itp
 *  - CPSBC provisional class: https://www.cpsbc.ca/licensees/licensing/itp/provisional
 *  - PRA-BC pre-screening requirements: https://www.prabc.ca/prabc-prescreening-requirements
 *  - Province of BC, PRA-BC and return of service: https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/physician-compensation/return-service-programs/practice-ready-assessment-bc
 *  - CFPC Equivalent Jurisdictional Pathway: https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/alternative-pathways-to-certification-in-family-me/equivalent-jurisdictional-pathway-to-certification
 *  - Royal College PER guidebook (April 2026): https://royalcollege.ca/content/dam/documents/assessment/credentials-and-exams/PER_GUIDEBOOK_APRIL_2026.pdf
 *  - MCC pathways for IMGs: https://mcc.ca/credentials-and-services/pathways-to-licensure/pathways-for-international-medical-graduates/
 *
 * CHANGELOG
 *  1.0.0-draft (2026-12-09): first version.
 *  1.0.1-draft (2026-12-09): scope change: removed the immigration/work-authorization next steps and the IRCC link. The navigator covers licensing and practice fit only.
 */
window.PIC_NAV_RULES = {
  version: "1.0.1-draft",
  lastReviewed: "2026-12-09",
  expertReviewed: false,

  // Jurisdictions named in the CPSBC July 6, 2026 bylaw update.
  // Family medicine: jurisdictions the CFPC recognizes for certification without examination.
  cfpcFamilyJurisdictions: ["uk", "ireland", "australia", "us"],
  // Specialists: jurisdictions under the RCPSC approved jurisdiction route (not all specialties in each).
  rcpscApprovedJurisdictions: ["uk", "ireland", "australia", "newzealand", "hongkong", "singapore", "southafrica", "switzerland"],

  countries: [
    { id: "uk", label: "United Kingdom" },
    { id: "ireland", label: "Ireland" },
    { id: "australia", label: "Australia" },
    { id: "newzealand", label: "New Zealand" },
    { id: "us", label: "United States" },
    { id: "hongkong", label: "Hong Kong" },
    { id: "singapore", label: "Singapore" },
    { id: "southafrica", label: "South Africa" },
    { id: "switzerland", label: "Switzerland" },
    { id: "other", label: "Another country" }
  ],
  areas: [
    { id: "family", label: "Family medicine / GP" },
    { id: "specialist", label: "A medical or surgical specialty" },
    { id: "unsure", label: "Not sure yet" }
  ],
  experience: [
    { id: "lt2", label: "Less than 2 years" },
    { id: "2to5", label: "2 to 5 years" },
    { id: "5to10", label: "5 to 10 years" },
    { id: "gt10", label: "More than 10 years" }
  ],

  links: {
    cpsbcBylaws: { label: "CPSBC: bylaw update (July 2026)", url: "https://www.cpsbc.ca/news/cpsbc-bylaws-updated-1" },
    cpsbcFaq: { label: "CPSBC: FAQ on the updated bylaws (PDF)", url: "https://www.cpsbc.ca/files/pdf/CPSBC-FAQ-Licensure-Eligibility-Requirements-Bylaws.pdf" },
    cpsbcItp: { label: "CPSBC: internationally trained physicians", url: "https://www.cpsbc.ca/licensees/licensing/itp" },
    cpsbcProvisional: { label: "CPSBC: provisional licence", url: "https://www.cpsbc.ca/licensees/licensing/itp/provisional" },
    cfpcEjp: { label: "CFPC: Equivalent Jurisdictional Pathway", url: "https://www.cfpc.ca/en/education-professional-development/examinations-and-certification/alternative-pathways-to-certification-in-family-me/equivalent-jurisdictional-pathway-to-certification" },
    rcpsc: { label: "Royal College: credentials and exams", url: "https://www.royalcollege.ca/" },
    rcpscPer: { label: "Royal College: PER guidebook (PDF)", url: "https://royalcollege.ca/content/dam/documents/assessment/credentials-and-exams/PER_GUIDEBOOK_APRIL_2026.pdf" },
    prabcReq: { label: "PRA-BC: pre-screening requirements", url: "https://www.prabc.ca/prabc-prescreening-requirements" },
    prabcApply: { label: "PRA-BC: how to apply", url: "https://www.prabc.ca/apply" },
    bcRos: { label: "Province of BC: PRA-BC return of service", url: "https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/physician-compensation/return-service-programs/practice-ready-assessment-bc" },
    mcc: { label: "MCC: pathways for international medical graduates", url: "https://mcc.ca/credentials-and-services/pathways-to-licensure/pathways-for-international-medical-graduates/" },
    hmbc: { label: "Health Match BC (free, government-funded)", url: "https://www.healthmatchbc.org/" }
  },

  /* evaluate(answers) -> { pathways:[], flags:[], nextSteps:[] }
     answers = { country, area, pgComplete:"yes"|"no", experience, licence:"yes"|"no" } */
  evaluate: function (a) {
    var R = this, out = { pathways: [], flags: [], nextSteps: [] };
    var inCfpc = R.cfpcFamilyJurisdictions.indexOf(a.country) > -1;
    var inAjr = R.rcpscApprovedJurisdictions.indexOf(a.country) > -1;

    if (a.pgComplete === "no") {
      out.flags.push({
        title: "Complete your postgraduate training first",
        body: ["The licensing routes described on this site are for physicians who have completed postgraduate training and, for the full-class routes, obtained certification.",
               "CPSBC asks graduating residents not to apply before they receive their certification and/or certificate of completion of training."],
        links: ["cpsbcFaq", "mcc"]
      });
    }

    var fam = (a.area === "family" || a.area === "unsure");
    var spec = (a.area === "specialist" || a.area === "unsure");

    if (fam && inCfpc) {
      out.pathways.push({
        kind: "primary",
        title: "Full class – family, through the CFPC recognized training pathway",
        body: ["Since July 6, 2026, CPSBC bylaws give family physicians who trained in Australia, Ireland, the United Kingdom or the United States a possible route to the full class of licence.",
               "CPSBC describes this route for physicians who completed at least two years of accredited postgraduate family medicine training in a CFPC-recognized jurisdiction and obtained certification as a family physician or GP in that same jurisdiction.",
               "Meeting the jurisdiction requirement alone does not guarantee eligibility; all other CPSBC requirements still apply."],
        links: ["cpsbcBylaws", "cpsbcFaq", "cfpcEjp"]
      });
    }
    if (fam && !inCfpc) {
      out.pathways.push({
        kind: "primary",
        title: "Provisional – family, through Practice Ready Assessment BC (PRA-BC)",
        body: ["PRA-BC is an assessment program for internationally trained family physicians. It includes a 12-week Clinical Field Assessment, and successful participants complete a three-year return of service in a BC community in need.",
               "PRA-BC pre-screening includes two years of postgraduate training leading to recognition as a GP/family physician, seven core rotations, at least two years of independent practice as a GP/family physician, recent clinical practice, and an accepted English language test.",
               "PRA-BC currently reports a very high application volume and a waitlist for expressions of interest received after July 31, 2026."],
        links: ["prabcReq", "prabcApply", "bcRos"]
      });
      if (a.country === "newzealand") {
        out.flags.push({
          title: "Note for New Zealand-trained family physicians",
          body: ["New Zealand is not among the family medicine jurisdictions (Australia, Ireland, UK, US) listed in the CPSBC FAQ for the new full-class family route. Check CPSBC and CFPC directly for your situation."],
          links: ["cpsbcFaq", "cfpcEjp"]
        });
      }
    }
    if (spec && inAjr) {
      out.pathways.push({
        kind: "primary",
        title: "Full class – specialty, through the Royal College approved jurisdiction route",
        body: ["Specialists who completed postgraduate training and hold both a completion-of-training certificate and specialty certification from an RCPSC approved jurisdiction may have a route to the full class of licence under the July 2026 CPSBC bylaws.",
               "Not all specialties or training dates are approved in every jurisdiction. Check your specialty with the Royal College."],
        links: ["cpsbcBylaws", "cpsbcFaq", "rcpsc"]
      });
    }
    if (spec && a.country === "us") {
      out.pathways.push({
        kind: "alt",
        title: "US-trained specialists: review CPSBC's guidance for USA-trained physicians",
        body: ["CPSBC publishes a separate set of frequently asked questions for physicians and surgeons trained in the United States. Review it, and the Royal College's exam eligibility information, for your specialty."],
        links: ["cpsbcItp", "rcpsc"]
      });
    }
    if (spec && !inAjr && a.country !== "us") {
      out.pathways.push({
        kind: "primary",
        title: "Provisional – specialty, through the Royal College Practice Eligibility Route (PER)",
        body: ["The PER is for specialists who trained outside Canada, the United States and the Royal College approved jurisdictions, in a recognized primary specialty with training substantially equivalent to Royal College standards.",
               "CPSBC states that PER applicants must sit and pass the Royal College exam before they are eligible for the provisional class. Provisional licensure also requires a sponsor (a health authority or BC medical school) and a CPSBC-approved supervisor."],
        links: ["rcpscPer", "cpsbcProvisional"]
      });
    }
    if (out.pathways.length === 0 || a.area === "unsure") {
      out.pathways.push({
        kind: "alt",
        title: "Other CPSBC licence classes",
        body: ["CPSBC also has assessment, associate physician, clinical observer and visiting physician classes for internationally trained physicians who do not qualify for the full or provisional class."],
        links: ["cpsbcItp"]
      });
    }

    if (a.experience === "lt2" && fam && !inCfpc) {
      out.flags.push({
        title: "Independent practice experience",
        body: ["PRA-BC pre-screening asks for at least two years of independent practice as a general or family practitioner. With less than two years, check the requirements carefully before applying."],
        links: ["prabcReq"]
      });
    }
    if (a.licence === "no") {
      out.flags.push({
        title: "Recent and active practice",
        body: ["Several routes look at recent practice. For example, PRA-BC asks for at least 24 weeks (and 960 hours) of clinical practice in the preceding three years, and the CFPC equivalent jurisdictional pathway asks for a valid, unrestricted licence and active practice in an approved jurisdiction.",
               "If you do not hold a current licence, check how that affects your options before you apply."],
        links: ["prabcReq", "cfpcEjp"]
      });
    }

    out.nextSteps = [
      { text: "Create a physiciansapply.ca account with the Medical Council of Canada and start source verification of your credentials.", link: "mcc" },
      { text: "Read the CPSBC requirements for your licence class, including English language proficiency, and confirm your eligibility with CPSBC before you apply.", link: "cpsbcItp" },
      { text: "Plan your timing: CPSBC publishes guidance on how far ahead of your intended start date to apply. Check it before you apply.", link: "cpsbcFaq" },
      { text: "Health Match BC offers free, government-funded recruitment support for physicians, and you can register with them directly.", link: "hmbc" }
    ];
    return out;
  }
};
