/* ISLPR Practice Hub — app logic (no server needed) */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const store = {
  get(k, d) { try { const v = localStorage.getItem("islpr_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("islpr_" + k, JSON.stringify(v)); } catch (e) {} }
};
const LEVELS = ["0", "0+", "1-", "1", "1+", "2", "2+", "3", "3+", "4", "4+", "5"];
const TARGETS = { Speaking: "4+", Listening: "4+", Reading: "4", Writing: "4" };

let timerId = null;
function stopTimer() { if (timerId) clearInterval(timerId); timerId = null; }
function startTimer(seconds, el, onDone) {
  stopTimer();
  let left = seconds;
  const draw = () => { const m = Math.floor(left / 60), s = left % 60; el.textContent = m + ":" + String(s).padStart(2, "0"); el.classList.toggle("warn", left <= 30); };
  draw();
  timerId = setInterval(() => { left--; draw(); if (left <= 0) { stopTimer(); if (onDone) onDone(); } }, 1000);
}

const PAGES = [
  ["home", "Overview", "Start"],
  ["strategies", "Strategies", "Learn"],
  ["vocab", "Vocabulary", "Learn"],
  ["grammar", "Grammar and tips", "Learn"],
  ["speaking", "Speaking", "Practise"],
  ["reading", "Reading", "Practise"],
  ["listening", "Listening", "Practise"],
  ["writing", "Writing", "Practise"],
  ["mock", "Mock test", "Test"],
  ["progress", "Progress", "Test"]
];

function buildNav(cur) {
  let html = '<h1>ISLPR Practice Hub<small>Maths and IPT teacher</small></h1>', g = "";
  PAGES.forEach(p => {
    if (p[2] !== g) { g = p[2]; html += '<div class="grp">' + g + "</div>"; }
    html += '<a href="#' + p[0] + '" class="' + (p[0] === cur ? "on" : "") + '">' + p[1] + "</a>";
  });
  $("#nav").innerHTML = html;
  $("#nav").classList.remove("open");
}

const R = {};

R.home = () => `
<h2>ISLPR Practice Hub</h2>
<p class="lead">Practice for the ISLPR professional registration test for teachers. Built from my own preparation files.</p>
<div class="grid">
 <div class="card"><div class="big">${SPEAKING.reduce((n, s) => n + s.qs.length, 0)}</div>speaking questions in ${SPEAKING.length} sets</div>
 <div class="card"><div class="big">${READING.length}</div>reading articles with ${READING.reduce((n, s) => n + s.qa.length, 0)} questions</div>
 <div class="card"><div class="big">${LISTENING.length}</div>listening clips with ${LISTENING.reduce((n, s) => n + s.qa.length, 0)} questions</div>
 <div class="card"><div class="big">${WRITING.length}</div>writing tasks with structures</div>
</div>
<h3>Your preparation path</h3>
<div class="card"><ol>
 <li><b>Learn the structures</b> in <a href="#strategies">Strategies</a>.</li>
 <li><b>Build vocabulary</b> with flashcards in <a href="#vocab">Vocabulary</a>.</li>
 <li><b>Practise each skill</b>: <a href="#speaking">Speaking</a>, <a href="#reading">Reading</a>, <a href="#listening">Listening</a>, <a href="#writing">Writing</a>.</li>
 <li><b>Sit a <a href="#mock">mock test</a></b> and record your level in <a href="#progress">Progress</a>.</li>
</ol></div>
<h3>Exam day at a glance</h3>
<div class="grid">
 <div class="card"><b>Session 1</b> (about 1 hour)<br>Speaking interview, Reading ×3, Listening ×3. Spoken summaries and questions after each passage and clip.</div>
 <div class="card"><b>Session 2: Writing</b> (1 h 15 min)<br>Task 1 about 150 words (email or letter). Task 2 about 250 words (article, report, speech, proposal). 60 minutes writing plus 15 minutes proofreading.</div>
</div>
<h3>The ISLPR scale</h3>
<div class="card">
 <div class="scale">${LEVELS.map(l => '<span class="' + (["3+", "4", "4+"].includes(l) ? "t" : "") + '">' + l + "</span>").join("")}</div>
 <p>Each skill is rated separately from 0 to 5. Teacher registration commonly asks for around Speaking 4+, Listening 4+, Reading 4 and Writing 4. Always confirm the current requirement with your registration body (for NSW, check NESA).</p>
</div>
<p><small>This site is a study aid. Levels you record are your own estimates, not official ISLPR results.</small></p>`;

R.strategies = () => {
  const keys = ["email", "letter", "article", "speech", "report", "proposal", "program"];
  return `<h2>Strategies</h2><p class="lead">Structures for every writing format, plus rules for the other skills.</p>
  <div class="card"><h3 style="margin-top:0">Speaking</h3><ul>
   <li>Answer every question in 4 to 6 sentences: answer, reason, example.</li>
   <li>Speak at a steady pace. Pause instead of using fillers.</li>
   <li>Link ideas: because, for example, as a result, however.</li>
   <li>If you do not understand, ask politely: Could you repeat that, please?</li></ul></div>
  <div class="card"><h3 style="margin-top:0">Reading and Listening</h3><ul>
   <li>Summaries must be in your own words. Copied sentences lower your score.</li>
   <li>Each listening clip plays once, so practise in exam mode.</li>
   <li>Note names, numbers and reasons while you read or listen.</li>
   <li>One reading passage is read aloud: practise clear pronunciation and phrasing.</li></ul></div>
  ${keys.map(k => { const s = STRUCTURES[k]; return `<div class="card"><h3 style="margin-top:0">${s.name}</h3>
   <ol>${s.skeleton.map(x => "<li>" + esc(x) + "</li>").join("")}</ol>
   ${s.phrases ? '<table><tr><th>Purpose</th><th>Key phrases</th></tr>' + s.phrases.map(p => "<tr><td>" + p[0] + "</td><td>" + esc(p[1]) + "</td></tr>").join("") + "</table>" : ""}
   ${s.general ? "<small>General guide. Check it against your own sample images.</small>" : ""}</div>`; }).join("")}
  <div class="card"><h3 style="margin-top:0">${esc(SAMPLE_SPEECH.title)}</h3>${SAMPLE_SPEECH.paras.map(p => "<p>" + esc(p) + "</p>").join("")}</div>`;
};

R.vocab = () => `<h2>Vocabulary</h2><p class="lead">Linking phrases and teaching words. Click the card to flip it.</p>
<div class="card"><div class="flip" id="fc"></div>
 <div class="row"><button id="prev" class="alt">Previous</button><button id="shuf" class="alt">Shuffle</button><button id="next">Next</button><span id="cnt"></span></div></div>
<h3>Linking phrases</h3><div class="card"><table>${LINKERS.map(l => "<tr><td><b>" + l[0] + "</b></td><td>" + esc(l[1]) + "</td></tr>").join("")}</table></div>
<h3>Word list</h3><div class="card"><table>${VOCAB.map(v => "<tr><td><b>" + esc(v[0]) + "</b></td><td>" + esc(v[1]) + "</td></tr>").join("")}</table></div>`;
R.vocab.after = () => {
  let i = 0, front = true, deck = VOCAB.slice();
  const draw = () => { const c = deck[i]; $("#fc").textContent = front ? c[0] : c[1]; $("#cnt").textContent = (i + 1) + " / " + deck.length; };
  $("#fc").onclick = () => { front = !front; draw(); };
  $("#next").onclick = () => { i = (i + 1) % deck.length; front = true; draw(); };
  $("#prev").onclick = () => { i = (i - 1 + deck.length) % deck.length; front = true; draw(); };
  $("#shuf").onclick = () => { deck.sort(() => Math.random() - .5); i = 0; front = true; draw(); };
  draw();
};

R.grammar = () => `<h2>Grammar and tips</h2><p class="lead">What lifts your writing and speaking to level 4.</p>
${GRAMMAR.map(g => '<div class="card"><b>' + esc(g[0]) + "</b><br>" + esc(g[1]) + "</div>").join("")}
<div class="card"><b>Before you finish, check</b><ul class="chk"><li>☐ Does every paragraph have one clear job?</li><li>☐ Is the request clear, with a deadline?</li><li>☐ Is the tone consistent from start to end?</li><li>☐ Have I proofread for grammar and spelling?</li></ul></div>`;

R.speaking = () => `<h2>Speaking</h2><p class="lead">Pick a set or a random question. Answer aloud, then use the checklist.</p>
<div class="card">
 <div class="row"><select id="sset"><option value="all">All sets (random)</option>${SPEAKING.map((s, i) => '<option value="' + i + '">' + esc(s.set) + "</option>").join("")}</select></div>
 <div class="row"><button id="sq">New question</button><button class="alt" id="stm">Start 60 s answer timer</button></div>
 <div class="big" id="sqt" style="margin:1rem 0">Press New question</div>
 <div class="timer" id="sti">1:00</div>
</div>
<div class="card"><b>Self-check</b><ul class="chk">
 <li><label><input type="checkbox"> I answered the question directly</label></li>
 <li><label><input type="checkbox"> I gave a reason and an example</label></li>
 <li><label><input type="checkbox"> I spoke clearly without long pauses</label></li>
 <li><label><input type="checkbox"> I used linking phrases</label></li>
 <li><label><input type="checkbox"> My grammar was accurate (tense, articles, plurals)</label></li></ul>
 <small>Tip: record yourself on your phone and listen back.</small></div>
<h3>All questions</h3>${SPEAKING.map(s => '<div class="card"><b>' + esc(s.set) + "</b><ol>" + s.qs.map(q => "<li>" + esc(q) + "</li>").join("") + "</ol></div>").join("")}`;
R.speaking.after = () => {
  $("#sq").onclick = () => {
    const v = $("#sset").value;
    const pool = v === "all" ? SPEAKING.flatMap(s => s.qs) : SPEAKING[+v].qs;
    $("#sqt").textContent = pick(pool); stopTimer(); $("#sti").textContent = "1:00"; $("#sti").classList.remove("warn");
  };
  $("#stm").onclick = () => startTimer(60, $("#sti"));
};

function qaPage(name, data, extra) {
  return `<h2>${name}</h2><p class="lead">${extra}</p>
  <div class="card"><select id="qsel">${data.map((d, i) => '<option value="' + i + '">' + esc(d.title) + "</option>").join("")}</select></div>
  <div id="qbody"></div>`;
}
function qaAfter(data, exam) {
  const draw = () => {
    const d = data[+$("#qsel").value];
    $("#qbody").innerHTML = `<div class="card"><a class="btn" target="_blank" rel="noopener" href="${d.url}">${exam ? "Open the video" : "Open the article"}</a>
      ${d.note ? "<p><small>" + esc(d.note) + "</small></p>" : ""}
      <p>${exam ? "Play it once only. Take notes, then answer from memory." : "Read it first, then answer in your own words."}</p>
      <div class="row"><button class="alt sm" id="showall">Show all answers</button><button class="alt sm" id="hideall">Hide all answers</button></div></div>
      <div class="card">${d.qa.map((x, i) => `<div class="q"><b>${i + 1}. ${esc(x[0])}</b><br>
        <textarea style="min-height:70px" placeholder="Your answer"></textarea>
        <button class="sm alt" data-i="${i}" style="margin-top:.4rem">Show answer</button>
        <div class="ans" id="a${i}">${esc(x[1])}</div></div>`).join("")}</div>`;
    $("#qbody").querySelectorAll("button[data-i]").forEach(b => b.onclick = () => { const a = $("#a" + b.dataset.i); a.style.display = a.style.display === "block" ? "none" : "block"; });
    $("#showall").onclick = () => $("#qbody").querySelectorAll(".ans").forEach(a => a.style.display = "block");
    $("#hideall").onclick = () => $("#qbody").querySelectorAll(".ans").forEach(a => a.style.display = "none");
  };
  $("#qsel").onchange = draw; draw();
}
R.reading = () => qaPage("Reading", READING, "Open the article, then answer each question. Practise summarising in your own words.");
R.reading.after = () => qaAfter(READING, false);
R.listening = () => qaPage("Listening", LISTENING, "Each clip is played once in the exam. Practise the same way.");
R.listening.after = () => qaAfter(LISTENING, true);

R.writing = () => `<h2>Writing</h2><p class="lead">Choose a task, follow the structure, and keep an eye on time and word count.</p>
<div class="card">
 <div class="row"><select id="wsel">${WRITING.map((w, i) => '<option value="' + i + '">' + (i + 1) + ". " + STRUCTURES[w.type].name.split(" (")[0] + " · " + esc(w.text.slice(0, 60)) + "…</option>").join("")}</select></div>
 <div class="row"><button class="alt sm" id="wrand">Random task</button></div>
 <div id="wtask"></div></div>`;
R.writing.after = () => {
  const draw = () => {
    const w = WRITING[+$("#wsel").value], s = STRUCTURES[w.type];
    const mins = w.task === 1 ? 20 : 40;
    $("#wtask").innerHTML = `<span class="pill">Task ${w.task}</span><span class="pill">about ${w.words} words</span><span class="pill">${s.name.split(" (")[0]}</span>
    <p class="big" style="font-size:1.25rem">${esc(w.text)}</p>
    <details><summary><b>Structure</b></summary><ol>${s.skeleton.map(x => "<li>" + esc(x) + "</li>").join("")}</ol></details>
    <div class="row"><span class="timer" id="wti">${mins}:00</span><button class="sm" id="wst">Start ${mins} min timer</button><span id="wc" class="pill">0 words</span></div>
    <textarea id="wtx" placeholder="Write here"></textarea>
    <div class="row"><button class="alt sm" id="wsave">Save draft</button><button class="alt sm" id="wclr">Clear</button></div>
    <div class="card"><b>Proofreading checklist</b><ul class="chk">
     <li><label><input type="checkbox"> Format and headings match the task type</label></li>
     <li><label><input type="checkbox"> Tone fits the reader (formal or semi-formal)</label></li>
     <li><label><input type="checkbox"> Request and deadline are clear</label></li>
     <li><label><input type="checkbox"> Articles, tenses and plurals checked</label></li>
     <li><label><input type="checkbox"> Spelling and punctuation checked</label></li>
     <li><label><input type="checkbox"> Word count is close to ${w.words}</label></li></ul></div>`;
    const key = "draft_" + $("#wsel").value, tx = $("#wtx");
    tx.value = store.get(key, "");
    const count = () => { const n = (tx.value.trim().match(/\S+/g) || []).length; $("#wc").textContent = n + " words"; };
    tx.oninput = count; count();
    $("#wst").onclick = () => startTimer(mins * 60, $("#wti"));
    $("#wsave").onclick = () => { store.set(key, tx.value); $("#wsave").textContent = "Saved"; setTimeout(() => $("#wsave").textContent = "Save draft", 1200); };
    $("#wclr").onclick = () => { tx.value = ""; count(); };
  };
  $("#wsel").onchange = () => { stopTimer(); draw(); };
  $("#wrand").onclick = () => { $("#wsel").value = Math.floor(Math.random() * WRITING.length); stopTimer(); draw(); };
  draw();
};

R.mock = () => `<h2>Mock test</h2><p class="lead">A full practice built from your own material. Follow the order and the timers.</p>
<div class="card"><button id="mgen">Generate a new mock test</button></div><div id="mbody"></div>`;
R.mock.after = () => {
  $("#mgen").onclick = () => {
    const sp = []; const all = SPEAKING.flatMap(s => s.qs);
    while (sp.length < 6) { const q = pick(all); if (!sp.includes(q)) sp.push(q); }
    const rd = READING.slice().sort(() => Math.random() - .5).slice(0, 3);
    const li = LISTENING.slice().sort(() => Math.random() - .5).slice(0, 3);
    const t1 = pick(WRITING.filter(w => w.task === 1)), t2 = pick(WRITING.filter(w => w.task === 2));
    $("#mbody").innerHTML = `
    <div class="card"><h3 style="margin-top:0">Session 1 · Speaking (about 10 min)</h3><ol>${sp.map(q => "<li>" + esc(q) + "</li>").join("")}</ol></div>
    <div class="card"><h3 style="margin-top:0">Session 1 · Reading ×3</h3><ul>${rd.map(r => '<li><a target="_blank" rel="noopener" href="' + r.url + '">' + esc(r.title) + "</a></li>").join("")}</ul><small>Read, then summarise aloud and answer the questions on the Reading page.</small></div>
    <div class="card"><h3 style="margin-top:0">Session 1 · Listening ×3</h3><ul>${li.map(r => '<li><a target="_blank" rel="noopener" href="' + r.url + '">' + esc(r.title) + "</a></li>").join("")}</ul><small>Play each clip once only.</small></div>
    <div class="card"><h3 style="margin-top:0">Session 2 · Writing (60 min + 15 min proofreading)</h3>
     <p><b>Task 1 (about ${t1.words} words, ${STRUCTURES[t1.type].name.split(" (")[0]}):</b> ${esc(t1.text)}</p>
     <p><b>Task 2 (about ${t2.words} words, ${STRUCTURES[t2.type].name.split(" (")[0]}):</b> ${esc(t2.text)}</p>
     <div class="row"><span class="timer" id="mti">60:00</span><button class="sm" id="m60">Start 60 min</button><button class="sm alt" id="m15">Start 15 min proofreading</button></div>
     <textarea placeholder="Task 1"></textarea><br><br><textarea placeholder="Task 2"></textarea></div>
    <p>Afterwards, record your estimated levels on the <a href="#progress">Progress</a> page.</p>`;
    $("#m60").onclick = () => startTimer(3600, $("#mti"));
    $("#m15").onclick = () => startTimer(900, $("#mti"));
  };
};

R.progress = () => {
  const log = store.get("progress", []);
  const latest = {}; log.forEach(l => latest[l.skill] = l.level);
  return `<h2>Progress</h2><p class="lead">Record your own estimated level after each practice. Estimates only, not official results.</p>
  <div class="card"><div class="row">
   <select id="pk" style="width:auto">${Object.keys(TARGETS).map(k => "<option>" + k + "</option>").join("")}</select>
   <select id="pl" style="width:auto">${LEVELS.map(l => "<option>" + l + "</option>").join("")}</select>
   <input type="text" id="pn" placeholder="Note (optional)" style="flex:1;min-width:160px">
   <button id="padd">Add</button></div></div>
  <div class="card"><h3 style="margin-top:0">Latest vs target</h3>
   ${Object.keys(TARGETS).map(k => { const cur = latest[k], ti = LEVELS.indexOf(TARGETS[k]), ci = cur ? LEVELS.indexOf(cur) : -1;
     const pct = ci < 0 ? 0 : Math.min(100, Math.round((ci + 1) / (ti + 1) * 100));
     return "<b>" + k + "</b> · now " + (cur || "–") + " · target " + TARGETS[k] + '<div class="bar"><i style="width:' + pct + '%"></i></div>'; }).join("")}
   <small>Adjust targets to match your registration body's requirement.</small></div>
  <div class="card"><h3 style="margin-top:0">History</h3>${log.length ? "<table><tr><th>Date</th><th>Skill</th><th>Level</th><th>Note</th></tr>" + log.slice().reverse().map(l => "<tr><td>" + esc(l.date) + "</td><td>" + esc(l.skill) + "</td><td>" + esc(l.level) + "</td><td>" + esc(l.note || "") + "</td></tr>").join("") + "</table>" : "Nothing recorded yet."}
   ${log.length ? '<p><button class="alt sm" id="pclr">Clear history</button></p>' : ""}</div>`;
};
R.progress.after = () => {
  $("#padd").onclick = () => {
    const log = store.get("progress", []);
    log.push({ date: new Date().toLocaleDateString("en-AU"), skill: $("#pk").value, level: $("#pl").value, note: $("#pn").value });
    store.set("progress", log); route();
  };
  const c = $("#pclr"); if (c) c.onclick = () => { if (confirm("Clear all progress history?")) { store.set("progress", []); route(); } };
};

function route() {
  stopTimer();
  const h = (location.hash || "#home").slice(1);
  const key = R[h] ? h : "home";
  buildNav(key);
  $("#app").innerHTML = R[key]();
  if (R[key].after) R[key].after();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
