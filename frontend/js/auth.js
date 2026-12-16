(function () {
  "use strict";

  function initPasswordToggles() {
    var buttons = document.querySelectorAll(".toggle-pass-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-target");
        var input = document.getElementById(targetId);
        if (!input) {
          return;
        }
        var isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        btn.textContent = isHidden ? "Hide" : "Show";
      });
    });
  }

  function initLoginForm() {
    var form = document.getElementById("login-form");
    var feedback = document.getElementById("auth-feedback");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value;

      if (feedback) {
        feedback.textContent = "";
        feedback.className = "form-feedback";
      }

      window.LumiereAPI.loginUser({ email: email, password: password }).then(function (res) {
        if (!res.ok) {
          if (feedback) {
            feedback.textContent = res.error;
            feedback.classList.add("feedback-error");
          }
          return;
        }
        if (feedback) {
          feedback.textContent = "Welcome back, " + res.user.fullName + "! Redirecting...";
          feedback.classList.add("feedback-success");
        }
        setTimeout(function () {
          window.location.href = "movies.html";
        }, 700);
      });
    });
  }

  function initSignupForm() {
    var form = document.getElementById("signup-form");
    var feedback = document.getElementById("auth-feedback");
    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fullName = document.getElementById("signup-name").value.trim();
      var email = document.getElementById("signup-email").value.trim();
      var phone = document.getElementById("signup-phone").value.trim();
      var password = document.getElementById("signup-password").value;
      var confirm = document.getElementById("signup-confirm").value;

      if (feedback) {
        feedback.textContent = "";
        feedback.className = "form-feedback";
      }

      if (password.length < 6) {
        if (feedback) {
          feedback.textContent = "Password must be at least 6 characters long.";
          feedback.classList.add("feedback-error");
        }
        return;
      }

      if (password !== confirm) {
        if (feedback) {
          feedback.textContent = "Passwords do not match.";
          feedback.classList.add("feedback-error");
        }
        return;
      }

      window.LumiereAPI.registerUser({
        fullName: fullName,
        email: email,
        phone: phone,
        password: password
      }).then(function (res) {
        if (!res.ok) {
          if (feedback) {
            feedback.textContent = res.error;
            feedback.classList.add("feedback-error");
          }
          return;
        }
        if (feedback) {
          feedback.textContent = "Account created! Redirecting to movies...";
          feedback.classList.add("feedback-success");
        }
        setTimeout(function () {
          window.location.href = "movies.html";
        }, 700);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPasswordToggles();
    initLoginForm();
    initSignupForm();
  });
})();
