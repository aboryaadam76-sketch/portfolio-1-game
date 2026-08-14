document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("menuToggle");
  var navList = document.getElementById("navList");

  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      navList.classList.toggle("open");
    });
  }

  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");

      var nameOk = name.value.trim().length >= 3;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      var messageOk = message.value.trim().length >= 5;

      name.style.borderColor = nameOk ? "" : "#e17055";
      email.style.borderColor = emailOk ? "" : "#e17055";
      message.style.borderColor = messageOk ? "" : "#e17055";

      if (nameOk && emailOk && messageOk) {
        success.style.display = "block";
        form.reset();
        setTimeout(function () {
          success.style.display = "none";
        }, 6000);
      }
    });
  }
});
