// JS nhẹ cho form newsletter (để trang có JS đúng yêu cầu)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".footer-newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Cảm ơn bạn đã đăng ký Email DU XUÂN LỤC CÁT!");
    form.reset();
  });
});
