// data.js - the starting movies for the Lumière Cinema database.
// It is used only once, by seed.js (npm run seed). It is NOT used by the website itself:
// the website always reads movies from MongoDB through the API.
//
// Each movie has the same shape the frontend already expected in Phase 1:
//   halls = the branches, and for each branch the formats with their showtimes.

module.exports = [
  {
    title: "Spider-Man: Brand New Day",
    shortTitle: "Spider-Man",
    genre: "Action",
    duration: "155 min",
    rating: "12+",
    releaseDate: "03 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Destin Daniel Cretton",
    cast: [
      "Tom Holland",
      "Zendaya",
      "Jacob Batalon",
      "Sadie Sink"
    ],
    formats: [
      "GOLD",
      "4DX",
      "Standard"
    ],
    featuredOnHome: true,
    poster: "https://i.ebayimg.com/images/g/y~oAAeSwzJ1qBeLB/s-l1200.jpg",
    synopsis: "Peter Parker navigates a fresh chapter in New York where old alliances are tested and a new threat forces Spider-Man to protect the city without anyone remembering who stands behind the mask.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          "4DX": [
            "2:45 PM",
            "6:30 PM",
            "10:15 PM"
          ],
          Standard: [
            "3:00 PM",
            "6:30 PM",
            "9:45 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          GOLD: [
            "3:45 PM",
            "10:00 PM"
          ],
          "4DX": [
            "1:30 PM",
            "7:45 PM"
          ],
          Standard: [
            "12:15 PM",
            "3:45 PM",
            "7:15 PM",
            "10:45 PM"
          ]
        }
      },
      {
        branch: "City Centre Almaza",
        formats: {
          "4DX": [
            "2:45 PM",
            "6:30 PM",
            "10:15 PM"
          ],
          Standard: [
            "3:00 PM",
            "6:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Dune: Part Three",
    shortTitle: "Dune: Part Three",
    genre: "Sci-Fi",
    duration: "165 min",
    rating: "18TC",
    releaseDate: "17 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Denis Villeneuve",
    cast: [
      "Timothée Chalamet",
      "Zendaya",
      "Jason Momoa",
      "Florence Pugh"
    ],
    formats: [
      "IMAX",
      "GOLD",
      "Standard"
    ],
    featuredOnHome: true,
    poster: "https://preview.redd.it/official-poster-for-dune-part-three-v0-ovb6sgu2t0ch1.jpeg?auto=webp&s=3b6a85d32a5673c23bf5606186c90493f0c3645d",
    synopsis: "Based on Frank Herbert's Dune Messiah, Paul Atreides faces the political and spiritual consequences of his rule over Arrakis in the monumental conclusion to Denis Villeneuve's trilogy.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          IMAX: [
            "12:30 PM",
            "4:00 PM",
            "7:30 PM",
            "11:00 PM"
          ],
          Standard: [
            "12:30 PM",
            "4:15 PM",
            "8:00 PM",
            "11:45 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          IMAX: [
            "1:00 PM",
            "4:30 PM",
            "8:00 PM",
            "11:30 PM"
          ],
          GOLD: [
            "12:45 PM",
            "4:30 PM",
            "8:15 PM"
          ],
          Standard: [
            "12:30 PM",
            "4:30 PM",
            "8:15 PM",
            "11:45 PM"
          ]
        }
      },
      {
        branch: "City Centre Almaza",
        formats: {
          GOLD: [
            "2:00 PM",
            "5:45 PM",
            "9:30 PM"
          ],
          Standard: [
            "1:15 PM",
            "5:00 PM",
            "8:45 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Avengers: Doomsday",
    shortTitle: "Avengers",
    genre: "Action",
    duration: "170 min",
    rating: "18TC",
    releaseDate: "18 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Anthony & Joe Russo",
    cast: [
      "Robert Downey Jr.",
      "Pedro Pascal",
      "Vanessa Kirby",
      "Anthony Mackie"
    ],
    formats: [
      "IMAX",
      "4DX",
      "GOLD",
      "Standard"
    ],
    featuredOnHome: true,
    poster: "https://i.redd.it/4xcitk12vdeh1.jpeg",
    synopsis: "Earth's Mightiest Heroes unite across fractured realities as Doctor Doom sets a multiversal reckoning in motion, pushing every alliance to the brink.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          IMAX: [
            "1:00 PM",
            "5:00 PM",
            "9:00 PM"
          ],
          "4DX": [
            "2:15 PM",
            "6:15 PM",
            "10:15 PM"
          ],
          Standard: [
            "12:00 PM",
            "4:00 PM",
            "8:00 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          IMAX: [
            "1:30 PM",
            "5:30 PM",
            "9:30 PM"
          ],
          GOLD: [
            "3:00 PM",
            "7:00 PM",
            "11:00 PM"
          ],
          Standard: [
            "1:00 PM",
            "4:45 PM",
            "8:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "The Hunger Games: Sunrise on the Reaping",
    shortTitle: "Hunger Games",
    genre: "Action",
    duration: "142 min",
    rating: "12+",
    releaseDate: "20 Nov 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Francis Lawrence",
    cast: [
      "Joseph Zada",
      "Whitney Peak",
      "Mckenna Grace",
      "Jesse Plemons"
    ],
    formats: [
      "IMAX",
      "GOLD",
      "Standard"
    ],
    featuredOnHome: true,
    poster: "https://i.ebayimg.com/images/g/rlIAAeSw4GNp3Iyk/s-l1200.jpg",
    synopsis: "Twenty-four years before Katniss Everdeen volunteered, a young Haymitch Abernathy is reaped from District 12 for the 50th Hunger Games—the deadly Second Quarter Quell.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          IMAX: [
            "2:00 PM",
            "5:30 PM",
            "9:00 PM"
          ],
          Standard: [
            "1:00 PM",
            "4:15 PM",
            "7:30 PM",
            "10:45 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          GOLD: [
            "3:15 PM",
            "7:00 PM",
            "10:30 PM"
          ],
          Standard: [
            "2:30 PM",
            "6:00 PM",
            "9:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Violent Night 2",
    shortTitle: "Violent Night 2",
    genre: "Action",
    duration: "110 min",
    rating: "18+",
    releaseDate: "03 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Tommy Wirkola",
    cast: [
      "David Harbour",
      "Kristen Bell",
      "Jared Harris"
    ],
    formats: [
      "GOLD",
      "4DX",
      "Standard"
    ],
    featuredOnHome: false,
    poster: "https://universalpictures.ca/wp-content/uploads/2026/08/Poster.jpg",
    synopsis: "Sapped of his magic, Santa must rediscover his faith in goodness and call in reinforcements from Mrs. Claus to stop ruthless mercenaries threatening a holiday mall.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          Standard: [
            "8:15 PM",
            "11:15 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          GOLD: [
            "10:00 PM"
          ],
          "4DX": [
            "8:15 PM"
          ],
          Standard: [
            "9:00 PM",
            "11:45 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Hexed",
    shortTitle: "Hexed",
    genre: "Animation",
    duration: "102 min",
    rating: "18TC",
    releaseDate: "27 Nov 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Josie Trinidad",
    cast: [
      "Ariana DeBose",
      "Chris Pine",
      "Alan Tudyk"
    ],
    formats: [
      "4DX",
      "Standard"
    ],
    featuredOnHome: false,
    poster: "https://cnbl-cdn.bamgrid.com/assets/251e6a6e168a536d359c2b1c92bd25f8caf5e47325acd91b1f3ac09791e367e6/original",
    synopsis: "An awkward teenager and his perfectionist mother discover his quirks are actually hidden magical powers, whisking them into a secret enchanted realm.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          "4DX": [
            "1:30 PM",
            "4:15 PM"
          ],
          Standard: [
            "12:00 PM",
            "2:45 PM",
            "5:30 PM"
          ]
        }
      },
      {
        branch: "City Centre Almaza",
        formats: {
          Standard: [
            "1:00 PM",
            "3:45 PM",
            "6:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "The Cat In The Hat",
    shortTitle: "Cat In The Hat",
    genre: "Animation",
    duration: "96 min",
    rating: "18TC",
    releaseDate: "04 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Alessandro Carloni",
    cast: [
      "Bill Hader",
      "Quinta Brunson",
      "Bowen Yang",
      "Matt Berry"
    ],
    formats: [
      "Standard",
      "4DX"
    ],
    featuredOnHome: false,
    poster: "https://preview.redd.it/official-poster-for-the-cat-in-the-hat-starring-bill-hader-v0-iafx99twaaaf1.jpeg?auto=webp&s=c78f59c68fd18b5d91efc7e1ca94f7dbc6c2668a",
    synopsis: "The mischievous Cat in the Hat returns in a vibrant animated adventure to cheer up two siblings adjusting to a brand-new town.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          Standard: [
            "11:30 AM",
            "2:00 PM",
            "4:30 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          "4DX": [
            "12:15 PM",
            "3:00 PM"
          ],
          Standard: [
            "1:00 PM",
            "3:30 PM",
            "6:00 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Maserati: The Brothers",
    shortTitle: "Maserati",
    genre: "Drama",
    duration: "128 min",
    rating: "12+",
    releaseDate: "04 Dec 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Bobby Moresco",
    cast: [
      "Anthony Hopkins",
      "Al Pacino",
      "Jessica Alba",
      "Andy García"
    ],
    formats: [
      "GOLD",
      "Standard"
    ],
    featuredOnHome: false,
    poster: "https://i.ytimg.com/vi/CfkI2nfCSG4/maxresdefault.jpg",
    synopsis: "The gripping true story of the Maserati brothers, whose obsession with speed, precision engineering, and family legacy forged an automotive icon.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          Standard: [
            "5:00 PM",
            "8:30 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          GOLD: [
            "6:15 PM",
            "9:45 PM"
          ],
          Standard: [
            "4:00 PM",
            "7:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Digger",
    shortTitle: "Digger",
    genre: "Drama",
    duration: "128 min",
    rating: "18+",
    releaseDate: "02 Oct 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Alejandro G. Iñárritu",
    cast: [
      "Tom Cruise",
      "Riz Ahmed",
      "John Goodman",
      "Sandra Hüller"
    ],
    formats: [
      "IMAX",
      "Standard"
    ],
    featuredOnHome: false,
    poster: "assets/posters/digger.svg",
    synopsis: "A powerful oil tycoon fights to avert a climate crisis he helped create in this black comedy from Academy Award winner Alejandro G. Iñárritu.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          IMAX: [
            "2:30 PM",
            "6:15 PM",
            "10:00 PM"
          ],
          Standard: [
            "1:45 PM",
            "5:30 PM",
            "9:15 PM"
          ]
        }
      },
      {
        branch: "Mall of Egypt",
        formats: {
          Standard: [
            "2:00 PM",
            "5:45 PM",
            "9:30 PM"
          ]
        }
      }
    ]
  },
  {
    title: "Toy Story 5",
    shortTitle: "Toy Story 5",
    genre: "Animation",
    duration: "102 min",
    rating: "PG",
    releaseDate: "19 Jun 2026",
    language: "English",
    subtitles: "Arabic",
    director: "Andrew Stanton & McKenna Harris",
    cast: [
      "Tom Hanks",
      "Tim Allen",
      "Joan Cusack",
      "Greta Lee"
    ],
    formats: [
      "Standard",
      "4DX"
    ],
    featuredOnHome: false,
    poster: "assets/posters/toy-story-5.svg",
    synopsis: "Woody, Buzz, Jessie and the gang face a new challenge to playtime when Lilypad, a brand-new tablet, arrives in Bonnie's home.",
    halls: [
      {
        branch: "City Centre Alexandria",
        formats: {
          Standard: [
            "11:00 AM",
            "1:30 PM",
            "4:00 PM"
          ],
          "4DX": [
            "12:15 PM",
            "3:15 PM"
          ]
        }
      },
      {
        branch: "City Centre Almaza",
        formats: {
          Standard: [
            "12:30 PM",
            "3:00 PM",
            "5:30 PM"
          ]
        }
      }
    ]
  }
];
