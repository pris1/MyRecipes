# MyRecipes

A full-stack MERN application for storing, organizing, retrieving and managing recipes in one place.

**Project status:** MVP refinement in progress. The application runs locally; a live demonstration has not yet been verified for this release.

## Project Overview and Motivation

MyRecipes was inspired by the challenge of keeping recipes organized across handwritten notebooks, cookbooks, emails and websites. The application brings recipes together in a personal collection and a shared, read-only community collection, making them easier to find and manage.

I originally developed MyRecipes in 2025 during my full-stack development training. In December 2026, I revisited the project to review the existing implementation, strengthen its technical foundations and improve the core user experience.

### MVP Scope

The MVP focuses on manual recipe entry and a complete recipe management workflow: Create, Read, Update and Delete (CRUD), with authentication, ownership-based authorization and public recipe discovery. A reliable and accessible core application takes priority over additional features. Other recipe import methods, image uploads and AI-assisted functionality are outside the current MVP scope.

## Current Features

- User registration, login and logout.
- Personal recipe collections for authenticated users.
- Creating, viewing, editing and deleting recipes, with modifications restricted to the recipe owner.
- Public, read-only community recipes and recipe detail pages.
- Recipes containing a title, category, ingredients, preparation steps and an optional image URL.
- Protected frontend pages and authenticated backend endpoints.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| JavaScript, React, Vite | Frontend development |
| React Router | Client-side navigation |
| Axios | HTTP requests from the frontend |
| HTML and CSS | Page structure and styling |
| Node.js and Express | Backend runtime and REST API |
| MongoDB and Mongoose | Database, data modelling and validation |
| JSON Web Tokens (JWT), jwt-decode | Token-based authentication and client-side token decoding |
| bcrypt | Password hashing |
| express-rate-limit | Login rate limiting |
| dotenv | Backend environment configuration |
| Git and GitHub | Version control |
| Thunder Client | Manual API testing |
| Trello | Initial project planning (2025) |

## Architecture

```text
React client
     │ HTTP requests / JSON responses
     ▼
Express REST API
     │ Routes, authentication middleware and controllers
     ▼
Mongoose models
     │
     ▼
MongoDB database
```

The client handles navigation, forms and presentation. The backend handles authentication, authorization, input validation, application logic and database access. Mongoose defines the data models and their relationships.

### Project Structure

```text
MyRecipes/
├── backend/
│   ├── authMiddelware/       # JWT verification middleware
│   ├── config/              # Database connection
│   ├── controllers/         # Request handling and application logic
│   ├── models/              # User and Recipe models
│   ├── routes/              # REST API routes
│   ├── server.js            # Express entry point
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/      # React components, including ProtectedRoute
│   │   └── utils/           # Token validation helpers
│   └── package.json
├── docs/                    # Project documentation
│   └── testing-and-review.md
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm (local development has been tested with Node.js 24.13.0).
- Git.
- A MongoDB database for local development and testing.

### Installation

With access to the repository, clone the current development branch:

```bash
git clone --branch prisca https://github.com/pris1/MyRecipes.git
cd MyRecipes
npm --prefix backend install
npm --prefix client install
```

### Environment Variables

Create a `backend/.env` file with your own local development configuration:

```dotenv
MONGODB_URI=your_mongodb_connection_string
SECRET_KEY=replace_with_your_own_random_signing_secret
SALT_ROUNDS=10
PORT=4000
```

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | Required MongoDB connection string |
| `SECRET_KEY` | Required JWT signing and verification secret; use a strong, independently generated value |
| `SALT_ROUNDS` | bcrypt cost factor; defaults to 10 |
| `PORT` | Backend HTTP port; defaults to 4000 |

The server checks for the required variables at startup. The values above are placeholders, not usable credentials. Keep actual environment files, passwords, signing secrets and tokens out of version control. Use a separate test database and credentials from production.

Local frontend requests currently target the backend on port `4000`. A standardized frontend API base URL configuration is part of the remaining refinement; this guide does not assume that a particular Vite environment variable is already implemented.

### Running the Application

From the project root, start the backend in one terminal:

```bash
npm --prefix backend start
```

In a second terminal, start the frontend:

```bash
npm --prefix client run dev
```

| Service | Local address |
| --- | --- |
| Frontend | `http://localhost:5173` |
| Backend API | `http://localhost:4000` |
| HTTP server health check | `http://localhost:4000/health` |

The backend must be running and connected to MongoDB for database-backed operations. The current health endpoint checks that the HTTP server responds; it is not yet a database readiness check.

### Available Scripts

Run these commands from the project root.

| Command | Purpose |
| --- | --- |
| `npm --prefix backend start` | Start the backend |
| `npm --prefix client run dev` | Start the Vite development server |
| `npm --prefix client run build` | Create the frontend production build |
| `npm --prefix client run lint` | Run ESLint on the frontend |
| `npm --prefix client run preview` | Preview the frontend production build locally |

## Application Routes

| Page | Access |
| --- | --- |
| Home, Register, Login | Public |
| Community Recipes and individual recipe details | Public |
| My Recipes (`/my-recipes`) | Authenticated |
| Add Recipe (`/add-recipe`) | Authenticated |
| Edit Recipe (`/edit-recipe/:id`) | Authenticated; the backend permits updates only by the owner |

React route protection improves navigation and access management for users. The backend independently enforces authentication and recipe ownership.

## REST API

### Users

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/users/register` | Public | Register a new account |
| POST | `/users/login` | Public, rate limited | Authenticate and receive a JWT |

### Recipes (Core MVP)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/recipes` | Public | Retrieve community recipes with pagination |
| GET | `/recipes/user` | Authenticated | Retrieve the user's own recipes with pagination |
| GET | `/recipes/:id` | Public | Retrieve an individual recipe |
| POST | `/recipes/create` | Authenticated | Create a recipe |
| PUT | `/recipes/update/:id` | Recipe owner | Update a recipe |
| DELETE | `/recipes/delete/:id` | Recipe owner | Delete a recipe |

`GET /health` is a public HTTP server health check. An existing `POST /recipes/save-recipe-of-the-day` route is outside the core MVP and is scheduled for retirement alongside the unfinished Recipe of the Day functionality.

Protected endpoints expect an authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Response Codes

| Status | Meaning |
| --- | --- |
| 200 | Successful retrieval, login, update or deletion |
| 201 | Successful registration or recipe creation |
| 400 | Invalid input covered by server validation, such as a malformed recipe ID |
| 401 | Missing or invalid authentication, or incorrect login credentials |
| 404 | Resource or route not found; also used for non-owned recipe modification requests |
| 409 | Duplicate email registration |
| 429 | Login rate limit exceeded |
| 500 | Unexpected server error; the client receives a generic message |

## Database Design

The application defines two primary Mongoose models: `User` and `Recipe`.

### User

| Field | Description |
| --- | --- |
| `_id` | MongoDB document identifier |
| `username` | Required display name, stored trimmed |
| `email` | Required email, normalized to lowercase and declared unique in the schema |
| `password` | Stored bcrypt password hash |
| `role` | `user` or `admin`; defaults to `user` |
| `favorites` | Array of recipe ObjectId references; outside the current MVP |
| `createdAt`, `updatedAt` | Mongoose timestamps |

Public registration assigns the `user` role. Administrative functionality is not part of this MVP.

### Recipe

| Field | Description |
| --- | --- |
| `_id` | MongoDB document identifier |
| `recipeTitle` | Required recipe name |
| `recipeCategory` | Breakfast, Lunch, Dinner, Dessert, Soup or Snack |
| `ingredients` | Array of ingredient strings |
| `steps` | Array of preparation instruction strings |
| `recipeImage` | Optional HTTP or HTTPS image URL |
| `sourceType` | Required source classification from the model's enum |
| `author` | Required ObjectId reference to `User` |
| `createdAt`, `updatedAt` | Mongoose timestamps |

The model supports several source classifications, but the current MVP focuses on manual entry. The ingredient and step arrays are defined in the schema; consistent item-by-item input and validation are still being refined.

### Relationships and Data Minimization

One user can create many recipes. Each recipe references its creator through the `author` field. The relationship supports personal recipe retrieval and ownership checks.

When retrieving a single recipe, the controller uses Mongoose `populate()` with a field selection:

```javascript
const recipe = await Recipe.findById(id)
  .populate('author', 'username');
```

This resolves the author reference while limiting the returned author fields to the username and the identifier included by default. It avoids exposing the author's email and password hash in that populated response.

## Authentication, Authorization and Security

The application implements a custom authentication workflow using bcrypt, signed JWTs and Express middleware.

**Registration.** The server validates required fields and input types, normalizes usernames and email addresses, checks email format and length, requires a minimum of 15 password characters for new accounts, rejects passwords exceeding 72 UTF-8 bytes, checks for duplicate emails and hashes the password before saving the user.

**Login and token verification.** The server compares the supplied password with the stored hash and, on success, returns a signed JWT valid for one hour. Protected routes use middleware to verify the Bearer token format, expected signing algorithm, signature, expiration and required claims. Incorrect credentials receive a generic login error message.

**Access control.** Recipe updates and deletions match both the recipe ID and the authenticated user's ID in a single database operation. Non-owned and nonexistent recipes return the same `404` response for these operations. Update operations also enable Mongoose schema validation. Invalid MongoDB recipe identifiers are rejected before database access.

**Frontend authentication.** A reusable protected route component and token validation utilities handle missing, malformed and expired tokens during navigation. Frontend token decoding is not a substitute for backend signature verification or authorization.

**Login rate limiting.** The login endpoint applies a per-client rate limit of 10 unsuccessful requests in a 15-minute window using an in-memory store. Successful requests are excluded from the count. Requests over the limit receive `429` responses.

**Logout.** Logging out clears the token from browser storage and updates navigation. It does not revoke a previously issued token on the server.

**Configuration and error handling.** The refinement work removed sensitive password and token logging, sanitized backend error responses and added startup checks for missing required environment variables.

These are implemented safeguards, not a claim that the application has completed a production security assessment.

## Development Workflow

The original project was developed in 2025. The December 2026 refinement work focuses on improving the existing implementation rather than rewriting the application.

My workflow is to review the current code and user journeys, identify and prioritize problems, define expected behavior, make a focused change, inspect the Git diff, test successful and unsuccessful scenarios, and commit related changes together. Findings and remaining work inform the next development task.

The development branch contains the ongoing refinements. Focused commit messages identify the individual tasks and their purpose.

## Testing and Verification

Testing uses manual REST API requests in Thunder Client and functional testing in the browser, with separate test data from production. The following scenarios have been exercised during the refinement work:

| Area | Observed result |
| --- | --- |
| Valid registration and login | `201` and `200` respectively |
| Invalid registration inputs | `400` for invalid email, missing/empty fields, non-text inputs and password length violations |
| Email normalization | Login succeeds using an uppercase version of the registered email |
| Incorrect credentials (Thunder Client) | Generic `401` responses for an existing test account with a wrong password and for an unregistered email |
| Protected API requests | Missing or malformed authentication rejected |
| Repeated failed login attempts | `429` after the configured limit |
| Recipe ownership | Owner-scoped modification works; non-owner modification requests are rejected |
| Recipe identifiers | Invalid IDs return `400`; a valid but nonexistent ID returns `404` |
| Public recipe details | Existing recipe can be retrieved without authentication |
| Frontend navigation and logout | Protected pages redirect unauthenticated visitors; logout returns the user to the login page |
| Startup configuration | Missing required environment variables prevent startup |

These observations describe individual manual checks, not a completed regression suite. Final functional, accessibility, dependency and deployment verification are still pending.

See [Testing and Review Findings](docs/testing-and-review.md) for the recorded baseline review. The development commit history documents subsequent fixes.

## Responsive Design and Accessibility

The original wireframes were designed primarily for desktop use. The current refinement work includes improving the existing interface across different screen sizes and reviewing semantic HTML, form labels, keyboard navigation, color contrast, responsive navigation and clear feedback for loading, validation and errors.

## Known Limitations and Remaining MVP Work

- Ingredient and instruction fields need consistent one-item-per-line entry, validation and rendering while preserving meaningful punctuation.
- Search and pagination require further review, including bounded pagination parameters and correct result counts.
- Frontend API configuration and handling of authentication failures require further refinement.
- JWTs are stored in browser `localStorage`, which is readable by scripts running on the page. Logout is local rather than server-side revocation, and token-expiry handling does not yet include all protected API failure scenarios.
- Login rate limit counts are held in memory and reset on server restart. Deployment behind a reverse proxy requires verified configuration.
- Favorites and Recipe of the Day are unfinished functionality outside the agreed MVP and will be retired from the release interface.
- Responsive layout, semantic HTML and accessibility verification are in progress.
- Dependency audit findings, final regression testing, database readiness checks and deployment configuration need further attention.
- The current verification evidence is manual; an automated test suite is a future improvement.

## Future Improvements

After the core MVP is verified, potential extensions include image uploads, recipe import from external sources, favorites, recipe recommendations, AI-assisted recipe extraction, automated tests and further session-management improvements. These are future possibilities, not currently supported MVP features.

## Documentation, Screenshots and Deployment

The `docs/` directory contains the baseline testing and review findings. Additional documentation will include the original wireframes, database schema diagram, selected planning evidence and final screenshots after verification.

The intended deployment setup uses Netlify for the frontend, Render for the backend and MongoDB Atlas for the database. Live demo links and screenshots will be added after the release checks have been completed. The current development version is not presented as production-ready.

## Author

**Pris** ([pris1](https://github.com/pris1))
