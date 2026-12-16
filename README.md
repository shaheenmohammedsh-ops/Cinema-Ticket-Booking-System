# Lumière Cinema

A cinema website for **City Centre Alexandria, Mall of Egypt and City Centre Almaza**. Visitors browse the movies, open a movie's page with its showtimes, pick seats on an interactive hall map and book their tickets. The cinema staff can add, edit and delete movies from a Manage page.

Web Programming, Fall 2026, Faculty of Computers and Data Science, Alexandria University.

- **Phase 1:** the front-end (HTML, CSS, JavaScript). The landing page matches the Figma design in Light and Dark themes.
- **Phase 2:** a Node.js + Express + MongoDB back-end, connected to the Phase 1 pages with `fetch()`. All data is saved permanently.

## Team Members

| Full name | Student ID | Contribution |
|---|---|---|
| Shaheen Mohammed Shaheen | 2403244186 | Front-End Development |
| Adam khaled Abd el moneam | 2403246384 | Front-End Development |
| Eyad zinhom Mohamed | 2403246787 | Front-End Development |
| Omar Alaa Salah Abdelaziz | 2403249858 | Back-End Development |
| Fady Mostafa Ibrahim | 2403248472 | Back-End Development |
| Issak ebrahim zaki | 2403248619 | Back-End Development |

The first three members developed the front-end (all HTML, CSS and JavaScript pages, themes and browser integration). The last three members developed the back-end and database (Express server, API routes, Mongoose models, seed data and MongoDB integration). All members collaborated on integration, testing and documentation. |

## Tech Stack

**Front-end:** HTML, CSS, JavaScript (no frameworks), Fetch API.

**Back-end:** Node.js, Express 4, MongoDB, Mongoose 8, dotenv.

## Project Structure

```
lumiere-cinema/
|-- backend/
|   |-- server.js        Express server and all API routes
|   |-- models/          Movie.js and Booking.js (Mongoose models)
|   |-- data.js          the 10 starting movies (used only by seed.js)
|   |-- seed.js          fills the database
|   |-- package.json
|   `-- .env.example     names of the environment variables
`-- frontend/            the Phase 1 pages (HTML, CSS, JS) + the new manage.html
`-- docs/screenshots/    screenshots of the pages (light/ and dark/)
```

## Database

Two collections (Mongoose models):

- **movies** (main collection, shown across the website): `title`, `shortTitle`, `genre`, `duration`, `rating`, `poster`, `synopsis`, `releaseDate`, `language`, `subtitles`, `director`, `cast`, `formats`, `featuredOnHome`, `halls` (branches with their showtimes). Title, genre, duration, rating, poster and synopsis are required.
- **bookings** (created by visitors with the booking form): `bookingCode`, `movieId`, `movieTitle`, `branch`, `date`, `format`, `showtime`, `seats`, `totalEgp`, `customerName`, `customerEmail`, `customerPhone`. All are required and the email is checked.

`npm run seed` inserts 10 movies.

### MongoDB Atlas (cloud) instead of a local server

If you do not want to install MongoDB locally, create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), create a database user, and allow your IP address in **Network Access**. Then put the cluster's connection string in `backend/.env`:

```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/lumiereCinemaDB
```

Everything else (`npm install`, `npm run seed`, `npm run dev`) stays the same.

## How to Run

**1. Install**
- [Node.js](https://nodejs.org) 18 or newer
- [MongoDB Community Server](https://www.mongodb.com/try/download/community), running on your computer (or a MongoDB Atlas connection string)

**2. Environment variables.** In the `backend` folder, copy `.env.example` to a new file named `.env`:

| Variable | Meaning | Default if missing |
|---|---|---|
| `MONGO_URI` | Address of the MongoDB database | `mongodb://127.0.0.1:27017/lumiereCinemaDB` |
| `PORT` | Port of the web server | `8081` |

**3. Run**

```bash
cd backend
npm install
npm run seed
npm run dev
```

Then open **http://localhost:8081**. The server serves the front-end pages too, so open the website from this address and not by double-clicking the HTML files.

> `npm run seed` empties the movies **and bookings** collections before inserting the starting movies, so running it again resets the database.

## Pages

| Page | File | What it does |
|---|---|---|
| Landing page | `index.html` | Shows the featured movies (loaded from the API) |
| Movies | `movies.html` | All movies, with search, genre and format filters (done by the API) |
| Movie details | `movie-details.html?id=...` | One movie with its cast and showtimes |
| Booking | `booking.html` | Seat map and booking form. Saves a booking in the `bookings` collection |
| Manage | `manage.html` | Add, edit and delete movies |
| Login / Sign Up | `login.html`, `signup.html` | Not part of Phase 2. They work in the browser (localStorage) as in Phase 1 |

## API Routes

Errors are sent as `{ "error": "message" }` with status **400** (missing or invalid data, wrong id) or **404** (not found).

### Movies

| Method | Route | What it does |
|---|---|---|
| GET | `/api/movies` | Get all movies. Filters: `?genre=Action`, `?format=IMAX`, `?search=dune` (title, genre or cast), `?featuredOnly=true` |
| GET | `/api/movies/:id` | Get one movie |
| POST | `/api/movies` | Add a movie (201) |
| PUT | `/api/movies/:id` | Edit a movie. Only the fields that are sent change |
| DELETE | `/api/movies/:id` | Delete a movie |

### Bookings

| Method | Route | What it does |
|---|---|---|
| GET | `/api/bookings` | Get all bookings, newest first. Filters: `?customerEmail=`, `?movieId=&branch=&date=&showtime=` |
| POST | `/api/bookings` | Create a booking (201). Refuses seats that are already booked for the same screening |

## Screenshots

All screenshots were captured from the running application (`npm run dev` + MongoDB) in a real browser.

### Light mode

| Page | Screenshot |
|---|---|
| Landing page | ![Home light](docs/screenshots/light/home-light.png) |
| Movies | ![Movies light](docs/screenshots/light/movies-light.png) |
| Movie details | ![Details light](docs/screenshots/light/details-light.png) |
| Booking | ![Booking light](docs/screenshots/light/booking-light.png) |
| Booking confirmation | ![Booking confirmation light](docs/screenshots/light/booking-confirmation.png) |
| Manage | ![Manage light](docs/screenshots/light/manage-light.png) |
| Login | ![Login light](docs/screenshots/light/login-light.png) |
| Sign Up | ![Signup light](docs/screenshots/light/signup-light.png) |

### Dark mode

| Page | Screenshot |
|---|---|
| Landing page | ![Home dark](docs/screenshots/dark/home-dark.png) |
| Movies | ![Movies dark](docs/screenshots/dark/movies-dark.png) |
| Movie details | ![Details dark](docs/screenshots/dark/details-dark.png) |
| Booking | ![Booking dark](docs/screenshots/dark/booking-dark.png) |
| Booking confirmation | ![Booking confirmation dark](docs/screenshots/dark/booking-confirmation.png) |
| Manage | ![Manage dark](docs/screenshots/dark/manage-dark.png) |
| Login | ![Login dark](docs/screenshots/dark/login-dark.png) |
| Sign Up | ![Signup dark](docs/screenshots/dark/signup-dark.png) |
