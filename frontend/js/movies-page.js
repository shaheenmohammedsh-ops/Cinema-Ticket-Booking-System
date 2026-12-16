(function () {
  "use strict";

  function renderCatalog(movies) {
    var grid = document.getElementById("movies-catalog-grid");
    if (!grid) {
      return;
    }

    grid.textContent = "";

    if (!movies.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No movies match your search or selected filters.";
      grid.appendChild(empty);
      return;
    }

    movies.forEach(function (movie) {
      var card = document.createElement("article");
      card.className = "catalog-card";

      var posterWrap = document.createElement("div");
      posterWrap.className = "catalog-poster-wrap";

      var img = document.createElement("img");
      img.className = "catalog-poster";
      img.src = movie.poster;
      img.alt = movie.title + " poster";

      var badge = document.createElement("span");
      badge.className = "rating-badge";
      badge.textContent = movie.rating;

      posterWrap.appendChild(img);
      posterWrap.appendChild(badge);
      card.appendChild(posterWrap);

      var body = document.createElement("div");
      body.className = "catalog-body";

      var title = document.createElement("h2");
      title.className = "catalog-movie-title";
      title.textContent = movie.title;

      var meta = document.createElement("div");
      meta.className = "catalog-meta";
      meta.textContent = movie.genre + " • " + movie.duration + " • " + movie.language;

      var pills = document.createElement("div");
      pills.className = "format-pills";
      movie.formats.forEach(function (fmt) {
        var pill = document.createElement("span");
        pill.className = "format-pill";
        pill.textContent = fmt;
        pills.appendChild(pill);
      });

      var actions = document.createElement("div");
      actions.className = "catalog-actions";

      var viewLink = document.createElement("a");
      viewLink.className = "btn-secondary";
      viewLink.href = "movie-details.html?id=" + encodeURIComponent(movie.id);
      viewLink.textContent = "View Movie";

      var bookLink = document.createElement("a");
      bookLink.className = "btn-primary";
      bookLink.href = "booking.html?id=" + encodeURIComponent(movie.id);
      bookLink.textContent = "Book";

      actions.appendChild(viewLink);
      actions.appendChild(bookLink);

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(pills);
      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function applyFilters() {
    var searchEl = document.getElementById("movie-search-input");
    var genreEl = document.getElementById("genre-filter-select");
    var formatEl = document.getElementById("format-filter-select");

    var filters = {
      search: searchEl ? searchEl.value.trim() : "",
      genre: genreEl ? genreEl.value : "All",
      format: formatEl ? formatEl.value : "All"
    };

    window.LumiereAPI.fetchMovies(filters).then(renderCatalog).catch(function (err) {
      var grid = document.getElementById("movies-catalog-grid");
      if (grid) {
        grid.textContent = "";
        var failed = document.createElement("div");
        failed.className = "empty-state";
        failed.textContent = "Could not load movies: " + err.message;
        grid.appendChild(failed);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var searchEl = document.getElementById("movie-search-input");
    var genreEl = document.getElementById("genre-filter-select");
    var formatEl = document.getElementById("format-filter-select");

    if (searchEl) {
      searchEl.addEventListener("input", applyFilters);
    }
    if (genreEl) {
      genreEl.addEventListener("change", applyFilters);
    }
    if (formatEl) {
      formatEl.addEventListener("change", applyFilters);
    }

    applyFilters();
  });
})();
