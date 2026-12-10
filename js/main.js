// Axiom Academy: loads courses from data/courses.csv and handles the enrollment form.
const WHATSAPP = "910000000000"; // your number with country code, no + sign
const SHEET_URL = "https://script.google.com/macros/s/AKfycbznaQ7uQJac2XB_sXg3oHib151r4N1IXh_qEI_PVhLCkMBo57sJhB9p89lPESpW2N4i/exec"; // Google Apps Script Web app URL

function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i+1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i+1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift();
  return rows.filter(r => r.length === head.length).map(r => Object.fromEntries(head.map((h, i) => [h, r[i].trim()])));
}

const money = n => "₹" + Number(n).toLocaleString("en-IN");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function priceHTML(c) {
  const m = String(c.price).trim().match(/^(\d+)\s*(.*)$/);
  const amount = m ? money(m[1]) : esc(c.price);
  const unit = m && m[2] ? ` <small>${esc(m[2].toLowerCase())}</small>` : "";
  const old = c.original_price ? ` <s>${money(c.original_price)}</s>` : "";
  return amount + unit + old;
}

function cardHTML(c) {
  return `<div class="card"><span class="meta">${esc(c.tag)} · ${esc(c.mode)}</span>
    <h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>
    <div class="price">${priceHTML(c)}</div>
    <p><a class="btn" href="#enroll" data-course="${esc(c.title)}" data-tag="${esc(c.tag)}">Enroll</a></p></div>`;
}

async function loadCourses() {
  const school = document.getElementById("school-grid");
  const comp = document.getElementById("courses-grid");
  const select = document.getElementById("c");
  try {
    const res = await fetch("data/courses.csv");
    if (!res.ok) throw new Error(res.status);
    const courses = parseCSV(await res.text());
    school.innerHTML = courses.filter(c => c.category === "school").map(cardHTML).join("");
    comp.innerHTML = courses.filter(c => c.category !== "school").map(cardHTML).join("");
    select.innerHTML = courses.map(c => `<option>${esc(c.title)}</option>`).join("");
    document.addEventListener("click", e => {
      const a = e.target.closest("[data-course]");
      if (a) { [...select.options].forEach(o => { if (o.text === a.dataset.course) select.value = o.text; }); }
    });
  } catch (err) {
    const msg = "<p>Courses could not be loaded. Please refresh the page or contact us.</p>";
    school.innerHTML = comp.innerHTML = msg;
  }
}

document.getElementById("f").addEventListener("submit", ev => {
  ev.preventDefault();
  const id = "AXM-" + Date.now().toString(36).toUpperCase().slice(-6);
  const data = { id: id, name: n.value, phone: p.value, email: e.value, course: c.value };

  // Save to Google Sheet and email the owner
  if (SHEET_URL.startsWith("https://")) {
    fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) }).catch(() => {});
  }

  document.getElementById("eid").textContent = id;
  const text = `Hi Axiom Academy, I want to enroll.\nName: ${data.name}\nPhone: ${data.phone}\nCourse: ${data.course}\nEnrollment ID: ${id}`;
  document.getElementById("wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  document.getElementById("idbox").style.display = "block";
});

loadCourses();
