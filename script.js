// SVXVS HACK 2027. Edit CONFIG to update links, dates and status.
const CONFIG = {
  eventName: "SVXVS HACK 2027",
  founderName: "Sandeep Berwer",
  founderEmail: "sandeepberwer2@gmail.com",
  contact: { email: "sandeepberwer2@gmail.com" },
  githubUrl: "https://github.com/Sahilberwer",
  linkedinUrl: "https://www.linkedin.com/in/sandeep-berwer/",
  registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfVUtXsW8ujwgOgibHzs99K_wEvJ3NCm3LVuM4T0qubHLAkUw/viewform?usp=sharing&ouid=108982690533638524265",
  discordUrl: "https://discord.gg/HbNpTRxyj",
  ideaSubmissionUrl: "https://forms.gle/YsHEdKrxbcraKfVx9",
  finalSubmissionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdjCOOdShfgacOgh2HuwjifBa27KUqL-7PHuK7I18gW4hFxvg/viewform?usp=sharing",
  startDate: "2027-01-06T18:00:00+05:30",
  endDate: "2027-01-07T18:00:00+05:30",
  scheduleConfirmed: false,
  registrationStatus: "open" // "open" or "closed"
};

// [track, id, title, problem, why it matters, direction, expected outcome]
const PROBLEMS = [
  ["AI/ML","AI-01","Doubt-solving study helper","Students get stuck on concepts outside class hours.","Unresolved doubts pile up.","Answer questions from a set of course notes and show the source passage.","A chat demo with cited answers."],
  ["AI/ML","AI-02","Crop leaf health checker","Small farmers may spot leaf disease late.","Late action can reduce yield.","Classify leaf photos using an open dataset and show confidence.","A photo upload that suggests a likely condition."],
  ["AI/ML","AI-03","Text reader for low vision","Printed notices and labels are hard to read for some people.","Access to information supports independence.","Combine OCR with text-to-speech.","A phone-friendly app that reads a photo aloud."],
  ["AI/ML","AI-04","Waste sorting assistant","People are unsure which bin an item belongs in.","Mixed waste is harder to recycle.","Classify item images into waste categories.","A camera demo with disposal guidance."],
  ["Web","WEB-01","Student team finder","Students struggle to find teammates with the right skills.","Good ideas stall without collaborators.","Profiles, skill tags and join requests.","A searchable team board."],
  ["Web","WEB-02","Local service directory","Newcomers find it hard to discover tutors, repairs and other services.","Local providers stay hidden.","Searchable listings with categories and locality.","A mobile-friendly directory."],
  ["Web","WEB-03","Campus resource booking","Labs, equipment and rooms get double-booked.","Time and resources are wasted.","A shared calendar with conflict checks.","A booking flow with availability view."],
  ["Web","WEB-04","Low-bandwidth learning hub","Heavy learning sites fail on slow connections.","Poor networks should not block study.","Light pages with offline caching.","Lessons that reopen without internet."],
  ["Open","OPEN-01","Civic issue reporter","Potholes and broken lights are reported inconsistently.","Unclear reports delay fixes.","Photo and location reports with status tracking.","A map of reports."],
  ["Open","OPEN-02","Water use tracker","Households rarely know where water goes.","Awareness helps conservation.","Manual or sensor-based logging with alerts.","A usage dashboard with tips."],
  ["Open","OPEN-03","Public service guide","People are unsure which documents a service needs.","Repeat visits cost time and money.","Step-by-step checklists linked to official sources.","A plain-language guide for a few services."],
  ["Open","OPEN-04","Surplus food connector","Events discard edible food while others need it.","It wastes food that could help.","Connect donors and volunteers with pickup times and safety notes.","A listing and claim prototype."]
];

const FAQS = [
  ["What is SVXVS HACK?","An independent, student-led 24-hour online hackathon."],
  ["Who can participate?","Students across India."],
  ["Is it online?","Yes, fully online."],
  ["What is the team size?","One to three members."],
  ["Can I participate individually?","Yes."],
  ["Can beginners participate?","Yes. Start with a small idea you can finish."],
  ["Can I use AI tools?","Yes, with disclosure (proposed rule)."],
  ["Can I use open-source code?","Yes, if you follow its licence and credit it."],
  ["How do I submit an idea?","The idea form is coming soon. Watch Discord."],
  ["How do I submit my project?","Use the final project submission form before the deadline."],
  ["Is GitHub required?","Yes, the final submission asks for a repository."],
  ["What happens after registration?","Join Discord, submit your idea and wait for confirmation."],
  ["How will projects be judged?","On a proposed 100-point rubric, shown under Judging."],
  ["How do I contact organizers?","Ask on Discord or email sandeepberwer2@gmail.com."],
  ["When will certificates be issued?","No date or criteria are confirmed yet. Any update will be announced officially."]
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const el = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };

// Links from CONFIG
$$("[data-link]").forEach((a) => { const url = CONFIG[a.dataset.link]; if (url) a.href = url; });
$$("[data-mail]").forEach((a) => { a.href = "mailto:" + CONFIG.founderEmail; a.textContent = CONFIG.founderEmail; });
if (CONFIG.registrationStatus === "closed") {
  $$('[data-link="registrationUrl"]').forEach((a) => { a.removeAttribute("href"); a.textContent = "Registration closed"; a.classList.add("off"); });
}
if (CONFIG.ideaSubmissionUrl.startsWith("https://")) {
  const a = $("#idea-link");
  a.href = CONFIG.ideaSubmissionUrl; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.textContent = "Submit your idea"; a.classList.remove("off"); a.removeAttribute("aria-disabled");
}

// Schedule status and countdown (only once confirmed)
$$("[data-status]").forEach((n) => { n.textContent = CONFIG.scheduleConfirmed ? "Confirmed schedule" : "Proposed Schedule – Subject to Confirmation"; });
if (CONFIG.scheduleConfirmed) {
  const out = $("#countdown");
  const tick = () => {
    const now = Date.now(), start = Date.parse(CONFIG.startDate), end = Date.parse(CONFIG.endDate);
    const left = Math.max(0, Math.floor(((now < start ? start : end) - now) / 1000));
    out.textContent = now >= end ? "Hacking has ended." :
      `${now < start ? "Starts" : "Ends"} in ${Math.floor(left / 86400)}d ${Math.floor(left / 3600) % 24}h ${Math.floor(left / 60) % 60}m ${left % 60}s`;
  };
  out.hidden = false; tick(); setInterval(tick, 1000);
}

// Problem statements
function showProblems(track) {
  $("#problem-list").replaceChildren(...PROBLEMS.filter((p) => track === "All" || p[0] === track).map(([t, id, title, ...parts]) => {
    const card = el("article"); card.className = "card";
    card.append(el("time", `${id} | ${t}`), el("h3", title));
    ["Problem", "Why it matters", "Direction", "Expected outcome"].forEach((label, i) => {
      const p = el("p"); p.append(el("b", label + ": "), parts[i]); card.append(p);
    });
    return card;
  }));
  $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === track));
}
["All", "AI/ML", "Web", "Open"].forEach((t) => { const b = el("button", t); b.type = "button"; b.onclick = () => showProblems(t); $("#filters").append(b); });
showProblems("All");

// FAQ: one open at a time
FAQS.forEach(([q, a]) => { const d = el("details"); d.append(el("summary", q), el("p", a)); $("#faq-list").append(d); });
$$("#faq-list details").forEach((item) => item.addEventListener("toggle", () => {
  if (item.open) $$("#faq-list details").forEach((o) => { if (o !== item) o.open = false; });
}));

// Mobile menu
const menu = $("#menu-btn"), nav = $("#nav");
const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });

// Back to top
const top_ = $("#top");
addEventListener("scroll", () => { top_.hidden = scrollY < 600; }, { passive: true });
top_.onclick = () => scrollTo({ top: 0 });
