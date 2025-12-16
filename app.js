// Smooth scroll buttons
document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    const sel = btn.getAttribute("data-scroll");
    const el = document.querySelector(sel);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Modal (index.html)
const modal = document.querySelector(".modal");
const openModalBtn = document.querySelector("[data-open-modal]");

function openModal(){
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal(){
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

if (openModalBtn) openModalBtn.addEventListener("click", openModal);

// ✅ แก้หลัก: ใช้ event delegation ให้คลิกตรงไหนในปุ่มก็ปิด
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close-modal]")) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Mini quiz (index.html)
const quiz = document.querySelector(".quiz");
if (quiz) {
  const result = quiz.querySelector(".quiz__result");
  quiz.querySelectorAll(".opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const ok = btn.dataset.answer === "correct";
      result.textContent = ok
        ? "✅ ถูกต้อง! Tableau เหมาะกับการทำ Dashboard/รายงานเชิงธุรกิจและการเล่าเรื่องข้อมูล"
        : "❌ ยังไม่ใช่ ลองใหม่: เน้นงาน Dashboard/Insight เชิงธุรกิจ";
    });
  });
}

// Table filter (tools.html)
const searchInput = document.getElementById("toolSearch");
const catSelect = document.getElementById("toolCategory");
const table = document.getElementById("toolsTable");

function filterTools(){
  if (!table) return;
  const q = (searchInput?.value || "").trim().toLowerCase();
  const cat = catSelect?.value || "all";

  const rows = table.querySelectorAll("tbody tr");
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    const rowCat = row.getAttribute("data-cat");

    const matchQ = !q || text.includes(q);
    const matchCat = (cat === "all") || (rowCat === cat);

    row.style.display = (matchQ && matchCat) ? "" : "none";
  });
}

if (searchInput) searchInput.addEventListener("input", filterTools);
if (catSelect) catSelect.addEventListener("change", filterTools);
filterTools();
