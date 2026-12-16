// Phase 2: the movies are no longer written here. They are stored in MongoDB and loaded
// through the API (see api.js). The starting movies now live in backend/data.js.
// Only the ticket price per format stays here, because it is a setting of the website, not movie data.
(function (global) {
  "use strict";

  var FORMAT_PRICES_EGP = {
    Standard: 180,
    IMAX: 260,
    "4DX": 310,
    GOLD: 420
  };

  global.LUMIERE_PRICES = FORMAT_PRICES_EGP;
})(window);
