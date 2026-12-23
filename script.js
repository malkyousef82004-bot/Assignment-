const form = document.getElementById("volunteerForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const role = document.getElementById("role").value;

  if (name.length < 3) {
    showMessage("اكتب الاسم الكامل (3 أحرف على الأقل).", "error");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    showMessage("أدخل بريد إلكتروني صحيح.", "error");
    return;
  }

  if (phone.length < 9) {
    showMessage("أدخل رقم جوال صحيح.", "error");
    return;
  }

  if (role === "") {
    showMessage("اختر مجال التطوع المناسب.", "error");
    return;
  }

  showMessage("تم استلام طلبك بنجاح، شكراً لمبادرتك " + name + "!", "success");
  form.reset();
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = "form-msg " + type;
}
