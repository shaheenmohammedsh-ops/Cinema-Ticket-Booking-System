(function () {
  "use strict";

  var editingId = null; // null = the form adds a new movie; otherwise it edits the movie with this id
  var currentMovies = [];

  function byId(id) {
    return document.getElementById(id);
  }

  function showMessage(message, type) {
    var box = byId("manage-feedback");
    box.textContent = message;
    box.className = "form-feedback " + type; // "feedback-error" or "feedback-success"
  }

  // ---------- the list of movies ----------
  function loadMovies() {
    return window.LumiereAPI.fetchMovies()
      .then(function (movies) {
        currentMovies = movies;
        renderList();
      })
      .catch(function (err) {
        var list = byId("manage-movies-list");
        list.textContent = "";
        var failed = document.createElement("div");
        failed.className = "empty-state";
        failed.textContent = "Could not load movies: " + err.message;
        list.appendChild(failed);
      });
  }

  function renderList() {
    var list = byId("manage-movies-list");
    list.textContent = "";
    byId("manage-list-heading").textContent = "Movies in the Database (" + currentMovies.length + ")";

    if (!currentMovies.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "There are no movies yet. Add the first one with the form.";
      list.appendChild(empty);
      return;
    }

    // newest first, so a movie you just added is at the top
    currentMovies.slice().reverse().forEach(function (movie) {
      list.appendChild(createRow(movie));
    });
  }

  function createRow(movie) {
    var row = document.createElement("article");
    row.className = "manage-row";
    if (movie.id === editingId) {
      row.classList.add("is-editing");
    }

    var thumb = document.createElement("img");
    thumb.className = "manage-thumb";
    thumb.src = movie.poster;
    thumb.alt = movie.title + " poster";

    var info = document.createElement("div");
    info.className = "manage-info";

    var title = document.createElement("div");
    title.className = "manage-movie-title";
    title.textContent = movie.title;
    if (movie.featuredOnHome) {
      var tag = document.createElement("span");
      tag.className = "manage-featured-tag";
      tag.textContent = "Home";
      title.appendChild(tag);
    }

    var meta = document.createElement("div");
    meta.className = "catalog-meta";
    meta.textContent =
      movie.genre + " • " + movie.duration + " • " + movie.rating + " • " + movie.formats.join(", ");

    info.appendChild(title);
    info.appendChild(meta);

    var actions = document.createElement("div");
    actions.className = "manage-row-actions";

    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-secondary";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", function () {
      startEditing(movie);
    });

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      removeMovie(movie);
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(actions);
    return row;
  }

  // ---------- the form ----------
  function getFormats() {
    var checked = document.querySelectorAll('input[name="movie-format"]:checked');
    return Array.prototype.map.call(checked, function (box) {
      return box.value;
    });
  }

  function setFormats(formats) {
    var boxes = document.querySelectorAll('input[name="movie-format"]');
    Array.prototype.forEach.call(boxes, function (box) {
      box.checked = formats.indexOf(box.value) !== -1;
    });
  }

  // Reads the form and builds the movie object that the API expects
  function readForm() {
    var castText = byId("movie-cast").value;
    return {
      title: byId("movie-title").value.trim(),
      shortTitle: byId("movie-short-title").value.trim() || byId("movie-title").value.trim(),
      genre: byId("movie-genre").value,
      duration: byId("movie-duration").value.trim(),
      rating: byId("movie-rating").value.trim(),
      releaseDate: byId("movie-release").value.trim(),
      director: byId("movie-director").value.trim(),
      cast: castText.split(",").map(function (name) { return name.trim(); }).filter(Boolean),
      poster: byId("movie-poster").value.trim(),
      formats: getFormats(),
      synopsis: byId("movie-synopsis").value.trim(),
      featuredOnHome: byId("movie-featured").checked
    };
  }

  function startEditing(movie) {
    editingId = movie.id;
    byId("movie-title").value = movie.title;
    byId("movie-short-title").value = movie.shortTitle || "";
    byId("movie-genre").value = movie.genre;
    byId("movie-duration").value = movie.duration;
    byId("movie-rating").value = movie.rating;
    byId("movie-release").value = movie.releaseDate || "";
    byId("movie-director").value = movie.director || "";
    byId("movie-cast").value = (movie.cast || []).join(", ");
    byId("movie-poster").value = movie.poster;
    setFormats(movie.formats || []);
    byId("movie-synopsis").value = movie.synopsis;
    byId("movie-featured").checked = movie.featuredOnHome === true;

    byId("manage-form-heading").textContent = "Edit Movie";
    byId("movie-submit-btn").textContent = "Save Changes";
    byId("movie-cancel-btn").classList.remove("hidden");
    showMessage("", "");
    renderList();
    byId("movie-form").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetForm() {
    editingId = null;
    byId("movie-form").reset();
    byId("manage-form-heading").textContent = "Add a Movie";
    byId("movie-submit-btn").textContent = "Add Movie";
    byId("movie-cancel-btn").classList.add("hidden");
  }

  function checkForm(movie) {
    if (!movie.title || !movie.duration || !movie.rating || !movie.poster || !movie.synopsis) {
      return "Please fill in the title, duration, age rating, poster address and synopsis.";
    }
    if (!movie.formats.length) {
      return "Please choose at least one format.";
    }
    return "";
  }

  function saveMovie(event) {
    event.preventDefault();
    var movie = readForm();

    var problem = checkForm(movie);
    if (problem) {
      showMessage(problem, "feedback-error");
      return;
    }

    var wasEditing = editingId !== null;
    var request = wasEditing
      ? window.LumiereAPI.updateMovie(editingId, movie)
      : window.LumiereAPI.createMovie(movie);

    request
      .then(function (saved) {
        resetForm();
        showMessage(
          '"' + saved.title + '" was ' + (wasEditing ? "updated." : "added to the database."),
          "feedback-success"
        );
        return loadMovies();
      })
      .catch(function (err) {
        showMessage("Could not save the movie: " + err.message, "feedback-error");
      });
  }

  function removeMovie(movie) {
    if (!window.confirm('Delete "' + movie.title + '" from the database?')) {
      return;
    }

    window.LumiereAPI.deleteMovie(movie.id)
      .then(function () {
        if (editingId === movie.id) {
          resetForm();
        }
        showMessage('"' + movie.title + '" was deleted.', "feedback-success");
        return loadMovies();
      })
      .catch(function (err) {
        showMessage("Could not delete the movie: " + err.message, "feedback-error");
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    byId("movie-form").addEventListener("submit", saveMovie);
    byId("movie-cancel-btn").addEventListener("click", function () {
      resetForm();
      showMessage("", "");
      renderList();
    });
    loadMovies();
  });
})();
