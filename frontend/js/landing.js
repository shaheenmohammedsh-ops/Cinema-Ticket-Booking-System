(function () {
  "use strict";

  // Two carousel pages. Each page shows two review cards and maps to the
  // active pill of the Figma pagination (page 0 -> 3rd dot, page 1 -> 1st dot).
  var TESTIMONIALS = [
    [
      {
        avatar: "assets/testimonials/avatar-1.png",
        name: "Omar Khaled",
        role: "Local Guide",
        count: "27 reviews",
        date: "6 months ago",
        quote:
          "The IMAX Laser screening of Dune was flawless, and the reclining seats were pure luxury."
      },
      {
        avatar: "assets/testimonials/avatar-2.png",
        name: "Nourhan Mansour",
        role: "Local Guide",
        count: "19 reviews",
        date: "4 months ago",
        quote:
          "Gold Lounge dining and Dolby Atmos sound made our premiere night truly unforgettable."
      }
    ],
    [
      {
        avatar: "assets/testimonials/avatar-1.png",
        name: "Youssef Samir",
        role: "Local Guide",
        count: "34 reviews",
        date: "3 months ago",
        quote:
          "4DX motion seats and crystal-clear visuals turned Spider-Man into a thrill ride."
      },
      {
        avatar: "assets/testimonials/avatar-2.png",
        name: "Salma Hassan",
        role: "Local Guide",
        count: "14 reviews",
        date: "5 months ago",
        quote:
          "Zero queues with QR tickets, spotless halls, and the comfiest legroom in Alexandria."
      }
    ]
  ];

  var PAGE_TO_DOT = [2, 0];

  function initThemeToggle() {
    var current = window.LumiereAPI.getTheme();
    window.LumiereAPI.setTheme(current);

    var btn = document.getElementById("theme-toggle-btn");
    if (!btn) {
      return;
    }

    function updateLabel(theme) {
      btn.textContent = theme === "dark" ? "Light Theme" : "Dark Theme";
    }

    updateLabel(current);
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      window.LumiereAPI.setTheme(next);
      updateLabel(next);
    });
  }

  function renderFeaturedMovies() {
    var container = document.getElementById("featured-movies-row");
    if (!container) {
      return;
    }

    window.LumiereAPI.fetchMovies({ featuredOnly: true }).then(function (movies) {
      container.textContent = "";
      movies.slice(0, 4).forEach(function (movie) {
        var card = document.createElement("article");
        card.className = "movie-poster-card";

        var img = document.createElement("img");
        img.className = "movie-poster-img";
        img.src = movie.poster;
        img.alt = movie.title + " movie poster";
        card.appendChild(img);

        var label = document.createElement("div");
        label.className = "movie-poster-label";

        var title = document.createElement("h3");
        title.className = "movie-poster-title";
        title.textContent = movie.shortTitle;

        var meta = document.createElement("span");
        meta.className = "movie-poster-meta";
        meta.textContent = movie.genre + " • " + movie.rating;

        label.appendChild(title);
        label.appendChild(meta);
        card.appendChild(label);

        var overlay = document.createElement("div");
        overlay.className = "movie-hover-actions";

        var hoverTitle = document.createElement("div");
        hoverTitle.className = "hover-movie-name";
        hoverTitle.textContent = movie.title;

        var viewBtn = document.createElement("a");
        viewBtn.className = "hover-btn hover-btn-view";
        viewBtn.href = "movie-details.html?id=" + encodeURIComponent(movie.id);
        viewBtn.textContent = "View Movie";

        var bookBtn = document.createElement("a");
        bookBtn.className = "hover-btn hover-btn-book";
        bookBtn.href = "booking.html?id=" + encodeURIComponent(movie.id);
        bookBtn.textContent = "Book";

        overlay.appendChild(hoverTitle);
        overlay.appendChild(viewBtn);
        overlay.appendChild(bookBtn);
        card.appendChild(overlay);

        container.appendChild(card);
      });
    }).catch(function () {
      container.textContent = "";
      var failed = document.createElement("div");
      failed.className = "empty-state";
      failed.textContent = "Could not load featured movies. Please try again later.";
      container.appendChild(failed);
    });
  }

  function initFaqAccordion() {
    var items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      var trigger = item.querySelector(".faq-trigger");
      if (!trigger) {
        return;
      }
      trigger.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        items.forEach(function (other) {
          other.classList.remove("open");
        });
        if (!isOpen) {
          item.classList.add("open");
        }
      });
    });
  }

  function initTestimonials() {
    var grid = document.getElementById("testimonials-grid");
    var dotsContainer = document.getElementById("testimonial-dots");
    var prevBtn = document.getElementById("testimonial-prev");
    var nextBtn = document.getElementById("testimonial-next");
    if (!grid || !dotsContainer) {
      return;
    }

    var pageIndex = 0;

    function buildCard(item) {
      var card = document.createElement("article");
      card.className = "testimonial-card";

      var metaWrap = document.createElement("div");
      metaWrap.className = "reviewer-meta";

      var avatar = document.createElement("div");
      avatar.className = "reviewer-avatar";
      var avatarImg = document.createElement("img");
      avatarImg.src = item.avatar;
      avatarImg.alt = item.name + " avatar";
      avatar.appendChild(avatarImg);

      var info = document.createElement("div");
      info.className = "reviewer-info";

      var nameEl = document.createElement("div");
      nameEl.className = "reviewer-name";
      nameEl.textContent = item.name;

      var subEl = document.createElement("div");
      subEl.className = "reviewer-sub";

      var roleEl = document.createElement("span");
      roleEl.className = "reviewer-role";
      roleEl.textContent = item.role;

      var countEl = document.createElement("span");
      countEl.className = "reviewer-count";
      countEl.textContent = item.count;

      subEl.appendChild(roleEl);
      subEl.appendChild(countEl);

      var starsRow = document.createElement("div");
      starsRow.className = "reviewer-stars-row";

      var stars = document.createElement("span");
      stars.className = "reviewer-stars";
      stars.setAttribute("role", "img");
      stars.setAttribute("aria-label", "Rated 5 out of 5 stars");

      var dateEl = document.createElement("span");
      dateEl.className = "reviewer-date";
      dateEl.textContent = item.date;

      starsRow.appendChild(stars);
      starsRow.appendChild(dateEl);

      info.appendChild(nameEl);
      info.appendChild(subEl);
      info.appendChild(starsRow);

      metaWrap.appendChild(avatar);
      metaWrap.appendChild(info);

      var badge = document.createElement("span");
      badge.className = "google-badge";

      var quote = document.createElement("p");
      quote.className = "testimonial-quote";
      quote.textContent = item.quote;

      card.appendChild(metaWrap);
      card.appendChild(badge);
      card.appendChild(quote);
      return card;
    }

    function renderPage(index) {
      var total = TESTIMONIALS.length;
      pageIndex = ((index % total) + total) % total;
      var pair = TESTIMONIALS[pageIndex];
      grid.textContent = "";

      pair.forEach(function (item) {
        grid.appendChild(buildCard(item));
      });

      var activeDot = PAGE_TO_DOT[pageIndex];
      var dots = dotsContainer.querySelectorAll(".carousel-dot");
      dots.forEach(function (dot, idx) {
        dot.classList.toggle("active", idx === activeDot);
      });
    }

    function pageForDot(dotIndex) {
      for (var p = 0; p < PAGE_TO_DOT.length; p += 1) {
        if (PAGE_TO_DOT[p] === dotIndex) {
          return p;
        }
      }
      return dotIndex >= 2 ? 0 : 1;
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderPage(pageIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderPage(pageIndex + 1);
      });
    }

    var dots = dotsContainer.querySelectorAll(".carousel-dot");
    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        renderPage(pageForDot(idx));
      });
    });

    renderPage(0);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    renderFeaturedMovies();
    initFaqAccordion();
    initTestimonials();
  });
})();
