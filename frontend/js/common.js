(function () {
  "use strict";

  function initSharedHeader() {
    var currentTheme = window.LumiereAPI.getTheme();
    window.LumiereAPI.setTheme(currentTheme);

    var themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.textContent = currentTheme === "dark" ? "Light Theme" : "Dark Theme";
      themeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        window.LumiereAPI.setTheme(next);
        themeBtn.textContent = next === "dark" ? "Light Theme" : "Dark Theme";
      });
    }

    var user = window.LumiereAPI.getCurrentUser();
    var userSlot = document.getElementById("nav-user-slot");
    var loginLink = document.getElementById("nav-login-link");
    var signupLink = document.getElementById("nav-signup-link");

    if (user && userSlot) {
      userSlot.textContent = "Hi, " + user.fullName.split(" ")[0];
      if (loginLink) {
        loginLink.textContent = "Logout";
        loginLink.href = "#logout";
        loginLink.addEventListener("click", function (event) {
          event.preventDefault();
          window.LumiereAPI.logoutUser().then(function () {
            window.location.reload();
          });
        });
      }
      if (signupLink) {
        signupLink.textContent = "My Bookings";
        signupLink.href = "booking.html#my-bookings";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", initSharedHeader);
})();
