// ===== إعدادات الموقع: عدّل هذه القيم =====
const CONFIG = {
  phone: "+000000000000",      // رقم الهاتف بصيغة دولية
  whatsapp: "000000000000",    // رقم واتساب بدون + أو أصفار
  name: "أمتسوج"
};

// تطبيق الأرقام على كل الروابط
document.querySelectorAll("[data-phone]").forEach(a => a.href = "tel:" + CONFIG.phone);
document.querySelectorAll("[data-wa]").forEach(a => a.href = "https://wa.me/" + CONFIG.whatsapp);
document.getElementById("year").textContent = new Date().getFullYear();

// قائمة الموبايل
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  btn.setAttribute("aria-expanded", false);
}));

// نموذج الطلب -> رسالة واتساب
document.getElementById("quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, v = n => f.elements[n].value.trim();
  const err = document.getElementById("formError");
  if (!v("name") || !v("phone") || !v("service")) {
    err.textContent = "الرجاء تعبئة الاسم ورقم الهاتف ونوع الخدمة.";
    err.hidden = false;
    return;
  }
  err.hidden = true;
  const msg = [
    `طلب عرض سعر - ${CONFIG.name}`,
    `الاسم: ${v("name")}`,
    `الهاتف: ${v("phone")}`,
    `الخدمة: ${v("service")}`,
    v("from") && `من: ${v("from")}`,
    v("to") && `إلى: ${v("to")}`,
    v("date") && `الموعد: ${v("date")}`,
    v("details") && `تفاصيل: ${v("details")}`
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});
