// ====== الإعدادات ======
// لما الـ backend يشتغل، حط رابط الـ endpoint هنا (مثال: "/api/courses" أو "https://your-api.com/api/courses")
const API_URL = "/api/courses";
const CURRENCY = "جنيه";

// بيانات تجريبية بتظهر لو الـ API لسه مش شغال
const SAMPLE = [
  { _id: "1", title: "JavaScript من الصفر", description: "أساسيات اللغة مع تمارين عملية.", price: 299, level: "مبتدئ", duration: "20 ساعة" },
  { _id: "2", title: "Node.js و Express", description: "ابني REST API كامل مع MongoDB.", price: 499, level: "متوسط", duration: "25 ساعة" },
  { _id: "3", title: "Python للـ Machine Learning", description: "من البيانات للموديل الأول بتاعك.", price: 599, level: "متوسط", duration: "30 ساعة" },
  { _id: "4", title: "مقدمة في Git و GitHub", description: "اشتغل على المشاريع بشكل احترافي.", price: 0, level: "مبتدئ", duration: "3 ساعات" },
];

const $ = (s) => document.querySelector(s);
const grid = $("#grid"), statusEl = $("#status");
let courses = [];

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function card(c) {
  const price = Number(c.price) || 0;
  const img = c.image
    ? `style="background-image:url('${esc(c.image)}')"`
    : "";
  return `
  <article class="card">
    <div class="card__img" ${img}>${c.image ? "" : esc((c.title || "?").trim()[0])}</div>
    <div class="card__body">
      <h3 class="card__title">${esc(c.title)}</h3>
      <div class="meta">
        ${c.level ? `<span class="tag">${esc(c.level)}</span>` : ""}
        ${c.duration ? `<span class="tag">${esc(c.duration)}</span>` : ""}
      </div>
      <p class="card__desc">${esc(c.description)}</p>
      <div class="card__foot">
        <div class="price ${price === 0 ? "free" : ""}">${price === 0 ? "مجاني" : `${price.toLocaleString("ar-EG")} <small>${CURRENCY}</small>`}</div>
        <a class="btn" href="course.html?id=${encodeURIComponent(c._id ?? c.id ?? "")}">التفاصيل</a>
      </div>
    </div>
  </article>`;
}

function render() {
  const q = $("#search").value.trim().toLowerCase();
  const sort = $("#sort").value;
  let list = courses.filter((c) => (c.title || "").toLowerCase().includes(q));
  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);

  statusEl.hidden = list.length > 0;
  statusEl.textContent = "مفيش كورسات مطابقة للبحث.";
  grid.innerHTML = list.map(card).join("");
}

async function load() {
  grid.innerHTML = '<div class="skeleton"></div>'.repeat(3);
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    // بيدعم: [..] أو { data: [..] } أو { data: { courses: [..] } } أو { courses: [..] }
    courses = Array.isArray(json) ? json : json.data?.courses ?? json.data ?? json.courses ?? [];
  } catch (e) {
    console.warn("API مش متاح، بستخدم بيانات تجريبية:", e);
    courses = SAMPLE;
  }
  render();
}

$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);
$("#year").textContent = new Date().getFullYear();
load();
