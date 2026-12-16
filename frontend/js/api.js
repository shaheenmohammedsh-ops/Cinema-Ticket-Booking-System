(function (global) {
  "use strict";

  var API_CONFIG = {
    USE_BACKEND: true,
    BASE_URL: "/api",
    STORAGE_KEYS: {
      USERS: "lumiere_users_v1",
      SESSION: "lumiere_session_v1",
      BOOKINGS: "lumiere_bookings_v1",
      LAST_EMAIL: "lumiere_last_email_v1",
      THEME: "lumiere_theme_v1"
    }
  };

  function readStorage(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function getTheme() {
    var saved = readStorage(API_CONFIG.STORAGE_KEYS.THEME, null);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return "dark";
  }

  function setTheme(theme) {
    var valid = theme === "light" ? "light" : "dark";
    writeStorage(API_CONFIG.STORAGE_KEYS.THEME, valid);
    document.documentElement.setAttribute("data-theme", valid);
    return valid;
  }

  // Reads the JSON answer of the API. If the server answered with an error (400, 404, 500...),
  // it throws an Error with the message sent by the server.
  function parseResponse(res) {
    return res.json().then(function (data) {
      if (!res.ok) {
        throw new Error((data && data.error) || "Request failed (" + res.status + ")");
      }
      return data;
    });
  }

  function fetchMovies(filters) {
    if (API_CONFIG.USE_BACKEND) {
      var query = new URLSearchParams(filters || {}).toString();
      return fetch(API_CONFIG.BASE_URL + "/movies" + (query ? "?" + query : "")).then(parseResponse);
    }

    var list = (global.LUMIERE_MOVIES || []).slice();
    if (filters) {
      if (filters.featuredOnly) {
        list = list.filter(function (m) {
          return m.featuredOnHome === true;
        });
      }
      if (filters.genre && filters.genre !== "All") {
        list = list.filter(function (m) {
          return m.genre.toLowerCase() === filters.genre.toLowerCase();
        });
      }
      if (filters.format && filters.format !== "All") {
        list = list.filter(function (m) {
          return m.formats.indexOf(filters.format) !== -1;
        });
      }
      if (filters.search) {
        var q = filters.search.toLowerCase();
        list = list.filter(function (m) {
          return (
            m.title.toLowerCase().indexOf(q) !== -1 ||
            m.genre.toLowerCase().indexOf(q) !== -1 ||
            m.cast.join(" ").toLowerCase().indexOf(q) !== -1
          );
        });
      }
    }
    return Promise.resolve(list);
  }

  function fetchMovieById(id) {
    if (API_CONFIG.USE_BACKEND) {
      return fetch(API_CONFIG.BASE_URL + "/movies/" + encodeURIComponent(id)).then(function (res) {
        if (res.status === 400 || res.status === 404) {
          return null;
        }
        return parseResponse(res);
      });
    }
    var movies = global.LUMIERE_MOVIES || [];
    var found = null;
    for (var i = 0; i < movies.length; i += 1) {
      if (movies[i].id === id) {
        found = movies[i];
        break;
      }
    }
    return Promise.resolve(found || movies[0] || null);
  }

  function getOccupiedSeats(movieId, branch, showtime, date, format) {
    var baseOccupied = ["A3", "A4", "C5", "C6", "D4", "E7", "F2", "F3"];

    if (API_CONFIG.USE_BACKEND) {
      var params = new URLSearchParams({
        movieId: movieId,
        branch: branch,
        showtime: showtime,
        date: date
      });
      if (format) {
        params.set("format", format);
      }
      return fetch(API_CONFIG.BASE_URL + "/bookings?" + params.toString())
        .then(parseResponse)
        .then(function (bookings) {
          bookings.forEach(function (b) {
            b.seats.forEach(function (seat) {
              if (baseOccupied.indexOf(seat) === -1) {
                baseOccupied.push(seat);
              }
            });
          });
          return baseOccupied;
        });
    }

    var bookings = readStorage(API_CONFIG.STORAGE_KEYS.BOOKINGS, []);
    bookings.forEach(function (b) {
      if (b.movieId === movieId && b.branch === branch && b.showtime === showtime) {
        b.seats.forEach(function (seat) {
          if (baseOccupied.indexOf(seat) === -1) {
            baseOccupied.push(seat);
          }
        });
      }
    });
    return Promise.resolve(baseOccupied);
  }

  function submitBooking(payload) {
    if (API_CONFIG.USE_BACKEND) {
      return fetch(API_CONFIG.BASE_URL + "/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok) {
            return { ok: false, error: data.error || "Booking failed." };
          }
          writeStorage(API_CONFIG.STORAGE_KEYS.LAST_EMAIL, payload.customerEmail);
          return { ok: true, booking: data };
        });
      });
    }

    var bookings = readStorage(API_CONFIG.STORAGE_KEYS.BOOKINGS, []);
    var code = "LUM-" + Math.floor(100000 + Math.random() * 900000);
    var record = {
      bookingCode: code,
      movieId: payload.movieId,
      movieTitle: payload.movieTitle,
      branch: payload.branch,
      date: payload.date,
      format: payload.format,
      showtime: payload.showtime,
      seats: payload.seats,
      totalEgp: payload.totalEgp,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      createdAt: new Date().toISOString()
    };
    bookings.unshift(record);
    writeStorage(API_CONFIG.STORAGE_KEYS.BOOKINGS, bookings);
    return Promise.resolve({ ok: true, booking: record });
  }

  // Login and Signup are not part of Phase 2, so they keep using localStorage (as in Phase 1).
  function registerUser(userInput) {
    var users = readStorage(API_CONFIG.STORAGE_KEYS.USERS, []);
    var emailLower = userInput.email.trim().toLowerCase();
    for (var i = 0; i < users.length; i += 1) {
      if (users[i].email === emailLower) {
        return Promise.resolve({ ok: false, error: "An account with this email already exists." });
      }
    }

    var newUser = {
      id: "usr_" + Date.now(),
      fullName: userInput.fullName.trim(),
      email: emailLower,
      phone: userInput.phone.trim(),
      password: userInput.password
    };
    users.push(newUser);
    writeStorage(API_CONFIG.STORAGE_KEYS.USERS, users);

    var session = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      phone: newUser.phone
    };
    writeStorage(API_CONFIG.STORAGE_KEYS.SESSION, session);
    return Promise.resolve({ ok: true, user: session });
  }

  function loginUser(credentials) {
    var users = readStorage(API_CONFIG.STORAGE_KEYS.USERS, []);
    var emailLower = credentials.email.trim().toLowerCase();
    for (var i = 0; i < users.length; i += 1) {
      if (users[i].email === emailLower && users[i].password === credentials.password) {
        var session = {
          id: users[i].id,
          fullName: users[i].fullName,
          email: users[i].email,
          phone: users[i].phone
        };
        writeStorage(API_CONFIG.STORAGE_KEYS.SESSION, session);
        return Promise.resolve({ ok: true, user: session });
      }
    }

    return Promise.resolve({ ok: false, error: "Invalid email or password." });
  }

  function getCurrentUser() {
    return readStorage(API_CONFIG.STORAGE_KEYS.SESSION, null);
  }

  function logoutUser() {
    global.localStorage.removeItem(API_CONFIG.STORAGE_KEYS.SESSION);
    return Promise.resolve({ ok: true });
  }

  function getUserBookings() {
    if (API_CONFIG.USE_BACKEND) {
      // "Your Recent Reservations" = bookings made with the logged-in user's email,
      // or with the email last used for a booking in this browser.
      var user = getCurrentUser();
      var email = (user && user.email) || readStorage(API_CONFIG.STORAGE_KEYS.LAST_EMAIL, "");
      if (!email) {
        return Promise.resolve([]);
      }
      return fetch(API_CONFIG.BASE_URL + "/bookings?customerEmail=" + encodeURIComponent(email)).then(parseResponse);
    }
    return Promise.resolve(readStorage(API_CONFIG.STORAGE_KEYS.BOOKINGS, []));
  }

  // ----- Manage page (Phase 2): add, edit and delete movies -----
  function sendMovie(method, url, movie) {
    return fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: movie ? JSON.stringify(movie) : undefined
    }).then(parseResponse);
  }

  function createMovie(movie) {
    return sendMovie("POST", API_CONFIG.BASE_URL + "/movies", movie);
  }

  function updateMovie(id, changes) {
    return sendMovie("PUT", API_CONFIG.BASE_URL + "/movies/" + encodeURIComponent(id), changes);
  }

  function deleteMovie(id) {
    return sendMovie("DELETE", API_CONFIG.BASE_URL + "/movies/" + encodeURIComponent(id));
  }

  global.LumiereAPI = {
    config: API_CONFIG,
    getTheme: getTheme,
    setTheme: setTheme,
    fetchMovies: fetchMovies,
    fetchMovieById: fetchMovieById,
    getOccupiedSeats: getOccupiedSeats,
    submitBooking: submitBooking,
    registerUser: registerUser,
    loginUser: loginUser,
    getCurrentUser: getCurrentUser,
    logoutUser: logoutUser,
    getUserBookings: getUserBookings,
    createMovie: createMovie,
    updateMovie: updateMovie,
    deleteMovie: deleteMovie
  };
})(window);
