(function () {
  "use strict";

  function getQueryParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function showDetailsMessage(message) {
    var title = document.getElementById("detail-title");
    var synopsis = document.getElementById("detail-synopsis");
    if (title) {
      title.textContent = message;
    }
    if (synopsis) {
      synopsis.textContent = "";
    }
  }

  function renderMovieDetails(movie) {
    if (!movie) {
      showDetailsMessage("Movie not found");
      return;
    }

    document.title = movie.title + " — Lumière Cinema";

    var poster = document.getElementById("detail-poster");
    var title = document.getElementById("detail-title");
    var synopsis = document.getElementById("detail-synopsis");
    var tags = document.getElementById("detail-tags");
    var director = document.getElementById("detail-director");
    var cast = document.getElementById("detail-cast");
    var release = document.getElementById("detail-release");
    var language = document.getElementById("detail-language");
    var bookBtn = document.getElementById("detail-book-btn");
    var showtimesWrap = document.getElementById("showtimes-container");

    if (poster) {
      poster.src = movie.poster;
      poster.alt = movie.title + " poster";
    }
    if (title) {
      title.textContent = movie.title;
    }
    if (synopsis) {
      synopsis.textContent = movie.synopsis;
    }
    if (director) {
      director.textContent = movie.director;
    }
    if (cast) {
      cast.textContent = movie.cast.join(", ");
    }
    if (release) {
      release.textContent = movie.releaseDate;
    }
    if (language) {
      language.textContent = movie.language + " (Subtitles: " + movie.subtitles + ")";
    }
    if (bookBtn) {
      bookBtn.href = "booking.html?id=" + encodeURIComponent(movie.id);
    }

    if (tags) {
      tags.textContent = "";
      [movie.genre, movie.duration, "Rated " + movie.rating].concat(movie.formats).forEach(function (label) {
        var span = document.createElement("span");
        span.className = "detail-tag";
        span.textContent = label;
        tags.appendChild(span);
      });
    }

    if (showtimesWrap) {
      showtimesWrap.textContent = "";
      movie.halls.forEach(function (hall) {
        var block = document.createElement("div");
        block.className = "branch-block";

        var branchTitle = document.createElement("h3");
        branchTitle.className = "branch-name";
        branchTitle.textContent = hall.branch;
        block.appendChild(branchTitle);

        Object.keys(hall.formats).forEach(function (fmt) {
          var row = document.createElement("div");
          row.className = "format-row";

          var fmtLabel = document.createElement("span");
          fmtLabel.className = "format-label";
          fmtLabel.textContent = fmt;
          row.appendChild(fmtLabel);

          hall.formats[fmt].forEach(function (timeStr) {
            var chip = document.createElement("a");
            chip.className = "time-chip";
            chip.textContent = timeStr;
            chip.href =
              "booking.html?id=" +
              encodeURIComponent(movie.id) +
              "&branch=" +
              encodeURIComponent(hall.branch) +
              "&format=" +
              encodeURIComponent(fmt) +
              "&time=" +
              encodeURIComponent(timeStr);
            row.appendChild(chip);
          });

          block.appendChild(row);
        });

        showtimesWrap.appendChild(block);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var movieId = getQueryParam("id");
    window.LumiereAPI.fetchMovieById(movieId).then(renderMovieDetails).catch(function (err) {
      showDetailsMessage("Could not load this movie: " + err.message);
    });
  });
})();
