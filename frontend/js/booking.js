(function () {
  "use strict";

  var ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
  var SEATS_PER_ROW = 10;
  var selectedSeats = [];
  var activeMovie = null;

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function populateMoviesDropdown(movies, initialId) {
    var select = document.getElementById("booking-movie-select");
    if (!select) {
      return;
    }
    select.textContent = "";
    movies.forEach(function (movie) {
      var opt = document.createElement("option");
      opt.value = movie.id;
      opt.textContent = movie.title;
      if (initialId && movie.id === initialId) {
        opt.selected = true;
      }
      select.appendChild(opt);
    });
  }

  function populateBranchAndFormat(movie, preferredBranch, preferredFormat, preferredTime) {
    var branchSelect = document.getElementById("booking-branch-select");
    var formatSelect = document.getElementById("booking-format-select");
    var timeSelect = document.getElementById("booking-time-select");

    if (!branchSelect || !formatSelect || !timeSelect || !movie) {
      return;
    }

    branchSelect.textContent = "";
    movie.halls.forEach(function (hall) {
      var opt = document.createElement("option");
      opt.value = hall.branch;
      opt.textContent = hall.branch;
      if (preferredBranch && hall.branch === preferredBranch) {
        opt.selected = true;
      }
      branchSelect.appendChild(opt);
    });

    function updateFormatsForBranch(targetFormat, targetTime) {
      var currentBranch = branchSelect.value;
      var hallObj = movie.halls[0];
      for (var i = 0; i < movie.halls.length; i += 1) {
        if (movie.halls[i].branch === currentBranch) {
          hallObj = movie.halls[i];
          break;
        }
      }

      formatSelect.textContent = "";
      var formats = Object.keys(hallObj.formats);
      formats.forEach(function (fmt) {
        var opt = document.createElement("option");
        opt.value = fmt;
        var price = (window.LUMIERE_PRICES && window.LUMIERE_PRICES[fmt]) || 180;
        opt.textContent = fmt + " (" + price + " EGP)";
        if (targetFormat && fmt === targetFormat) {
          opt.selected = true;
        }
        formatSelect.appendChild(opt);
      });

      updateTimesForFormat(hallObj, targetTime);
    }

    function updateTimesForFormat(hallObj, targetTime) {
      var fmt = formatSelect.value;
      var times = (hallObj && hallObj.formats[fmt]) || ["3:00 PM", "7:00 PM", "10:30 PM"];
      timeSelect.textContent = "";
      times.forEach(function (t) {
        var opt = document.createElement("option");
        opt.value = t;
        opt.textContent = t;
        if (targetTime && t === targetTime) {
          opt.selected = true;
        }
        timeSelect.appendChild(opt);
      });
    }

    branchSelect.onchange = function () {
      selectedSeats = [];
      updateFormatsForBranch(null, null);
      refreshSeatMap();
      updateSummary();
    };

    formatSelect.onchange = function () {
      var currentBranch = branchSelect.value;
      var hallObj = movie.halls[0];
      for (var i = 0; i < movie.halls.length; i += 1) {
        if (movie.halls[i].branch === currentBranch) {
          hallObj = movie.halls[i];
          break;
        }
      }
      selectedSeats = [];
      updateTimesForFormat(hallObj, null);
      refreshSeatMap();
      updateSummary();
    };

    timeSelect.onchange = function () {
      selectedSeats = [];
      refreshSeatMap();
      updateSummary();
    };

    updateFormatsForBranch(preferredFormat, preferredTime);
  }

  function refreshSeatMap() {
    var seatMap = document.getElementById("seat-map");
    var branchSelect = document.getElementById("booking-branch-select");
    var timeSelect = document.getElementById("booking-time-select");
    var dateInput = document.getElementById("booking-date-input");
    var formatSelect = document.getElementById("booking-format-select");
    if (!seatMap || !activeMovie || !branchSelect || !timeSelect) {
      return;
    }

    window.LumiereAPI.getOccupiedSeats(
      activeMovie.id,
      branchSelect.value,
      timeSelect.value,
      dateInput ? dateInput.value : "",
      formatSelect ? formatSelect.value : ""
    ).then(
      function (occupiedList) {
        seatMap.textContent = "";

        ROWS.forEach(function (rowLetter, rowIdx) {
          var rowDiv = document.createElement("div");
          rowDiv.className = "seat-row";

          var label = document.createElement("span");
          label.className = "row-code";
          label.textContent = rowLetter;
          rowDiv.appendChild(label);

          for (var num = 1; num <= SEATS_PER_ROW; num += 1) {
            var seatId = rowLetter + num;
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "seat-btn";
            btn.textContent = String(num);
            btn.setAttribute("data-seat", seatId);

            if (rowIdx >= 6) {
              btn.classList.add("vip-seat");
            }

            if (occupiedList.indexOf(seatId) !== -1) {
              btn.classList.add("occupied");
              btn.disabled = true;
            } else if (selectedSeats.indexOf(seatId) !== -1) {
              btn.classList.add("selected");
            }

            btn.addEventListener("click", function () {
              var id = this.getAttribute("data-seat");
              var idx = selectedSeats.indexOf(id);
              if (idx === -1) {
                selectedSeats.push(id);
                this.classList.add("selected");
              } else {
                selectedSeats.splice(idx, 1);
                this.classList.remove("selected");
              }
              updateSummary();
            });

            rowDiv.appendChild(btn);
          }

          seatMap.appendChild(rowDiv);
        });
      }
    ).catch(function (err) {
      showFeedback("Could not load the seat map: " + err.message, "feedback-error");
    });
  }

  // Shows a message under the booking form (type is "feedback-error" or "feedback-success")
  function showFeedback(message, type) {
    var feedback = document.getElementById("booking-feedback");
    if (!feedback) {
      return;
    }
    feedback.textContent = message;
    feedback.className = "form-feedback " + type;
  }

  function getSeatTotalEgp() {
    var formatSelect = document.getElementById("booking-format-select");
    var fmt = formatSelect ? formatSelect.value : "Standard";
    var basePrice = (window.LUMIERE_PRICES && window.LUMIERE_PRICES[fmt]) || 180;
    var total = 0;

    selectedSeats.forEach(function (seatId) {
      var isVipRow = seatId.charAt(0) === "G" || seatId.charAt(0) === "H";
      total += basePrice + (isVipRow ? 40 : 0);
    });
    return total;
  }

  function updateSummary() {
    if (!activeMovie) {
      return;
    }
    var thumb = document.getElementById("summary-poster");
    var titleEl = document.getElementById("summary-movie-title");
    var metaEl = document.getElementById("summary-movie-meta");
    var branchOut = document.getElementById("summary-branch");
    var formatOut = document.getElementById("summary-format");
    var timeOut = document.getElementById("summary-time");
    var seatsOut = document.getElementById("summary-seats");
    var totalOut = document.getElementById("summary-total");

    var branchSelect = document.getElementById("booking-branch-select");
    var formatSelect = document.getElementById("booking-format-select");
    var timeSelect = document.getElementById("booking-time-select");
    var dateInput = document.getElementById("booking-date-input");

    if (thumb) {
      thumb.src = activeMovie.poster;
      thumb.alt = activeMovie.title;
    }
    if (titleEl) {
      titleEl.textContent = activeMovie.title;
    }
    if (metaEl) {
      metaEl.textContent = activeMovie.genre + " • " + activeMovie.duration + " • " + activeMovie.rating;
    }
    if (branchOut && branchSelect) {
      branchOut.textContent = branchSelect.value;
    }
    if (formatOut && formatSelect) {
      formatOut.textContent = formatSelect.value;
    }
    if (timeOut && timeSelect && dateInput) {
      timeOut.textContent = dateInput.value + " at " + timeSelect.value;
    }
    if (seatsOut) {
      seatsOut.textContent = selectedSeats.length ? selectedSeats.join(", ") : "None selected";
    }
    if (totalOut) {
      totalOut.textContent = getSeatTotalEgp() + " EGP";
    }
  }

  function renderRecentBookings() {
    var listEl = document.getElementById("recent-bookings-list");
    if (!listEl) {
      return;
    }
    window.LumiereAPI.getUserBookings().then(function (bookings) {
      listEl.textContent = "";

      if (!bookings.length) {
        var empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No bookings yet. Select seats above to reserve your tickets.";
        listEl.appendChild(empty);
        return;
      }

      showRecentBookings(listEl, bookings);
    }).catch(function (err) {
      listEl.textContent = "";
      var failed = document.createElement("div");
      failed.className = "empty-state";
      failed.textContent = "Could not load your reservations: " + err.message;
      listEl.appendChild(failed);
    });
  }

  function showRecentBookings(listEl, bookings) {
    bookings.slice(0, 6).forEach(function (b) {
      var card = document.createElement("article");
      card.className = "booking-history-card";

      var code = document.createElement("div");
      code.className = "gold-eyebrow";
      code.textContent = b.bookingCode;

      var movie = document.createElement("h3");
      movie.className = "serif-title";
      movie.textContent = b.movieTitle;

      var details = document.createElement("p");
      details.className = "catalog-meta";
      details.textContent =
        b.branch + " • " + b.format + " • " + b.date + " at " + b.showtime;

      var seats = document.createElement("p");
      seats.className = "spec-value";
      seats.textContent = "Seats: " + b.seats.join(", ") + " (" + b.totalEgp + " EGP)";

      card.appendChild(code);
      card.appendChild(movie);
      card.appendChild(details);
      card.appendChild(seats);
      listEl.appendChild(card);
    });
  }

  function initBookingForm() {
    var form = document.getElementById("booking-form");
    var feedback = document.getElementById("booking-feedback");
    var confirmationBox = document.getElementById("ticket-confirmation-box");
    var ticketCodeEl = document.getElementById("confirmed-ticket-code");
    var ticketSummaryEl = document.getElementById("confirmed-ticket-details");

    var user = window.LumiereAPI.getCurrentUser();
    if (user) {
      var nameInput = document.getElementById("guest-name");
      var emailInput = document.getElementById("guest-email");
      var phoneInput = document.getElementById("guest-phone");
      if (nameInput) {
        nameInput.value = user.fullName;
      }
      if (emailInput) {
        emailInput.value = user.email;
      }
      if (phoneInput && user.phone) {
        phoneInput.value = user.phone;
      }
    }

    if (!form) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (feedback) {
        feedback.textContent = "";
        feedback.className = "form-feedback";
      }

      if (!activeMovie) {
        showFeedback("Please choose a movie first.", "feedback-error");
        return;
      }

      if (!selectedSeats.length) {
        if (feedback) {
          feedback.textContent = "Please select at least one seat from the map.";
          feedback.classList.add("feedback-error");
        }
        return;
      }

      var payload = {
        movieId: activeMovie.id,
        movieTitle: activeMovie.title,
        branch: document.getElementById("booking-branch-select").value,
        date: document.getElementById("booking-date-input").value,
        format: document.getElementById("booking-format-select").value,
        showtime: document.getElementById("booking-time-select").value,
        seats: selectedSeats.slice(),
        totalEgp: getSeatTotalEgp(),
        customerName: document.getElementById("guest-name").value.trim(),
        customerEmail: document.getElementById("guest-email").value.trim(),
        customerPhone: document.getElementById("guest-phone").value.trim()
      };

      window.LumiereAPI.submitBooking(payload).then(function (res) {
        if (!res.ok) {
          showFeedback(res.error || "Booking failed. Please try again.", "feedback-error");
          refreshSeatMap(); // maybe someone else took a seat: show the latest map
          return;
        }
        if (res.ok && res.booking) {
          showFeedback("Your booking was saved successfully.", "feedback-success");
          if (confirmationBox) {
            confirmationBox.classList.remove("hidden");
          }
          if (ticketCodeEl) {
            ticketCodeEl.textContent = res.booking.bookingCode;
          }
          if (ticketSummaryEl) {
            ticketSummaryEl.textContent =
              res.booking.movieTitle +
              " — " +
              res.booking.branch +
              " (" +
              res.booking.format +
              ") on " +
              res.booking.date +
              " at " +
              res.booking.showtime +
              " | Seats: " +
              res.booking.seats.join(", ") +
              " | Total: " +
              res.booking.totalEgp +
              " EGP";
          }
          selectedSeats = [];
          refreshSeatMap();
          updateSummary();
          renderRecentBookings();
        }
      }).catch(function () {
        showFeedback("Could not reach the server. Please try again.", "feedback-error");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var dateInput = document.getElementById("booking-date-input");
    var today = new Date();
    var todayStr =
      today.getFullYear() +
      "-" +
      String(today.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(today.getDate()).padStart(2, "0");
    if (dateInput) {
      dateInput.min = todayStr;
      if (!dateInput.value || dateInput.value < todayStr) {
        dateInput.value = todayStr;
      }
      dateInput.addEventListener("change", function () {
        selectedSeats = [];
        refreshSeatMap();
        updateSummary();
      });
    }

    var movieId = getParam("id");
    var branchParam = getParam("branch");
    var formatParam = getParam("format");
    var timeParam = getParam("time");

    window.LumiereAPI.fetchMovies().then(function (movies) {
      var movieExists = movies.some(function (m) {
        return m.id === movieId;
      });
      var initialId = movieExists ? movieId : movies[0] && movies[0].id;
      populateMoviesDropdown(movies, initialId);

      var movieSelect = document.getElementById("booking-movie-select");
      if (movieSelect) {
        movieSelect.addEventListener("change", function () {
          selectedSeats = [];
          window.LumiereAPI.fetchMovieById(movieSelect.value).then(function (m) {
            activeMovie = m;
            populateBranchAndFormat(m, null, null, null);
            refreshSeatMap();
            updateSummary();
          });
        });
      }

      window.LumiereAPI.fetchMovieById(initialId).then(function (m) {
        activeMovie = m;
        populateBranchAndFormat(m, branchParam, formatParam, timeParam);
        refreshSeatMap();
        updateSummary();
      });
    }).catch(function (err) {
      showFeedback("Could not load movies: " + err.message, "feedback-error");
    });

    initBookingForm();
    renderRecentBookings();
  });
})();
