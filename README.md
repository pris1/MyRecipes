# MyRecipes

A full-stack MERN application for storing, organizing and managing personal recipes and browsing recipes shared by other users.

**Status (30 December 2026):** Core MVP implemented and deployed. Core production workflows and selected security checks passed; isolation of login rate-limit counters between clients requires further investigation.

**Live demo:** [MyRecipes](https://myrecipesaregood.netlify.app/) · [Community Recipes](https://myrecipesaregood.netlify.app/community-recipes) (no login required).

The first recipe request after a period of inactivity may take longer. On 30 December, recipes appeared automatically after an initial delay, without refreshing the page.

## Project Overview and MVP

MyRecipes was inspired by the challenge of keeping recipes organized across handwritten notebooks, cookbooks, emails and websites. I originally developed the application during my full-stack development training in 2025 and revisited it in December 2026 to improve its technical foundations and core user experience.

The MVP focuses on manual recipe entry and complete CRUD (Create, Read, Update and Delete) functionality, with authentication, ownership-based authorization and public recipe discovery.

### Current Features

- User registration, login and logout.
- Personal recipe collections; only the owner can modify or delete their recipes.
- Public, read-only community recipes and full recipe details.
- Forward and backward pagination for recipe collections.
- Recipe title, category, ingredients, preparation steps and optional image URL.
- One-item-per-line entry, displayed as ingredient bullets and numbered instructions.
- Protected frontend pages, authenticated backend endpoints and server-side validation.

Favorites, external recipe saving, Recipe of the Day, image uploads and automated recipe extraction are outside the current MVP.

## Technology Stack

| Area                             | Technologies                                            |
| -------------------------------- | ------------------------------------------------------- |
| Frontend                         | JavaScript, React, Vite, React Router, Axios, HTML, CSS |
| Backend                          | Node.js, Express, MongoDB, Mongoose                     |
| Authentication and configuration | JWT, jwt-decode, bcrypt, express-rate-limit, dotenv     |
| Development and testing          | Git, GitHub, Thunder Client, Chrome DevTools            |
| Planning and design              | Trello (2025), Figma                                    |
| Hosting                          | Netlify, Render, MongoDB Atlas                          |

## Architecture and Project Structure

```text
React client ── HTTP / JSON ──▶ Express REST API
                                │ Routes, middleware, controllers
                                ▼
                             Mongoose
                                ▼
                             MongoDB
```

React handles navigation, forms and presentation. Express handles authentication, authorization, validation and application logic. Mongoose defines the data models and enables database access.

```text
MyRecipes/
├── backend/
│   ├── authMiddelware/       # JWT verification
│   ├── config/              # Database connection
│   ├── controllers/         # Request handling and application logic
│   ├── models/              # User and Recipe models
│   ├── routes/              # REST API routes
│   ├── utils/               # Reusable recipe validation
│   ├── server.js            # Express entry point
│   └── package.json
├── client/
│   ├── public/_redirects    # Netlify SPA routing
│   ├── src/
│   │   ├── components/      # React UI and ProtectedRoute
│   │   └── utils/           # Token and recipe transformation helpers
│   └── package.json
├── docs/testing-and-review.md
├── .gitignore
└── README.md
```

## Getting Started

**Prerequisites:** Node.js and npm (tested locally with Node.js 24.13.0), Git and a MongoDB database for development and testing.

Clone the current development branch:

```bash
git clone --branch prisca https://github.com/pris1/MyRecipes.git
cd MyRecipes
npm --prefix backend install
npm --prefix client install
```

Create `backend/.env` with your own local configuration:

```dotenv
MONGODB_URI=your_mongodb_connection_string
SECRET_KEY=replace_with_your_own_random_signing_secret
SALT_ROUNDS=10
PORT=4000
```

`MONGODB_URI` and `SECRET_KEY` are required and checked at startup. The bcrypt cost factor defaults to 10 and the HTTP port to 4000. Use a strong, independently generated signing secret, separate test credentials/database, and never commit actual secrets, tokens or environment files.

Create `client/.env`:

```dotenv
VITE_API_URL=http://localhost:4000
```

The client reads `import.meta.env.VITE_API_URL`; Netlify supplies the production API URL. Variables prefixed with `VITE_` are included in the frontend build and must not contain secrets.

### Running Locally

From the project root, run the backend and frontend in separate terminals:

```bash
npm --prefix backend start
npm --prefix client run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- HTTP health check: `http://localhost:4000/health`

Database-backed operations require a running backend connected to MongoDB. The health endpoint currently checks HTTP server responsiveness, not database readiness.

Other available commands:

| Command                           | Purpose                      |
| --------------------------------- | ---------------------------- |
| `npm --prefix client run build`   | Production build             |
| `npm --prefix client run lint`    | ESLint                       |
| `npm --prefix client run preview` | Preview the production build |

## Application Routes

| Page                                                                       | Access                                             |
| -------------------------------------------------------------------------- | -------------------------------------------------- |
| Home (`/`), Register (`/register`), Login (`/login`)                       | Public                                             |
| Community Recipes (`/community-recipes`), View Recipe (`/view-recipe/:id`) | Public                                             |
| My Recipes (`/my-recipes`), Add Recipe (`/add-recipe`)                     | Authenticated                                      |
| Edit Recipe (`/edit-recipe/:id`)                                           | Authenticated; backend updates restricted to owner |

Frontend route protection supports navigation; backend authentication and authorization independently enforce access.

## REST API

| Method | Endpoint              | Access / purpose                           |
| ------ | --------------------- | ------------------------------------------ |
| POST   | `/users/register`     | Public — register                          |
| POST   | `/users/login`        | Public, rate limited — receive JWT         |
| GET    | `/recipes`            | Public — paginated community recipes       |
| GET    | `/recipes/user`       | Authenticated — paginated personal recipes |
| GET    | `/recipes/:id`        | Public — retrieve recipe                   |
| POST   | `/recipes/create`     | Authenticated — create recipe              |
| PUT    | `/recipes/update/:id` | Owner — update recipe                      |
| DELETE | `/recipes/delete/:id` | Owner — delete recipe                      |
| GET    | `/health`             | Public — HTTP health check                 |

Protected endpoints expect:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The legacy `POST /recipes/save-recipe-of-the-day` route remains outside the MVP and requires review before supporting external recipe saving.

**Response codes:** `200` success; `201` creation/registration; `400` invalid input or malformed recipe ID; `401` missing/invalid authentication or incorrect credentials; `404` missing resource or non-owned recipe modification; `409` duplicate email; `429` login rate limit; `500` unexpected server error with a generic client response.

## Database Design

The application uses two Mongoose models. One user can create many recipes; a recipe references its creator through `author`. This relationship enables personal recipe retrieval and ownership checks.

| User field               | Description                                              |
| ------------------------ | -------------------------------------------------------- |
| `_id`                    | MongoDB identifier                                       |
| `username`               | Required, trimmed display name                           |
| `email`                  | Required, lowercase, unique in schema                    |
| `password`               | bcrypt password hash                                     |
| `role`                   | `user` (default) or `admin`; registration assigns `user` |
| `favorites`              | Recipe ObjectId references; outside MVP                  |
| `createdAt`, `updatedAt` | Mongoose timestamps                                      |

| Recipe field             | Description                                      |
| ------------------------ | ------------------------------------------------ |
| `_id`                    | MongoDB identifier                               |
| `recipeTitle`            | Required, trimmed, non-blank                     |
| `recipeCategory`         | Breakfast, Lunch, Dinner, Dessert, Soup or Snack |
| `ingredients`, `steps`   | Non-empty arrays of non-blank strings            |
| `recipeImage`            | Optional HTTP/HTTPS image URL                    |
| `sourceType`             | Server assigns `typing` for manual entry         |
| `author`                 | Required ObjectId reference to User              |
| `createdAt`, `updatedAt` | Mongoose timestamps                              |

Administrative functionality is outside the MVP. When retrieving a single recipe, the controller uses:

```javascript
const recipe = await Recipe.findById(id).populate('author', 'username');
```

This returns the author's username and default identifier, not their email or password hash.

### Data Transformation and Validation

```text
Multiline textarea
       │ textToArray()
       ▼
Array of strings (JSON)
       │ Controller and Mongoose schema validation
       ▼
MongoDB
       │ API response
       ├── View: ingredient bullets, numbered steps
       └── Edit: arrayToText() restores multiline text
```

Blank lines are removed while meaningful punctuation, including ingredient commas, is preserved. The frontend performs input checks and normalization; the backend validates raw ingredient/step arrays before Mongoose casting and rejects invalid input, including blank titles, malformed IDs, invalid categories and image URLs. Client-side checks are not a substitute for server-side validation.

## Authentication, Authorization and Security

- **Registration:** Checks required fields, types, email format and length, trims usernames, normalizes emails to lowercase and rejects duplicates. New passwords require at least 15 Unicode code points and at most 72 UTF-8 bytes. Passwords are hashed using bcrypt; existing accounts can still log in with their correct password.
- **Login and JWT verification:** Correct credentials return a signed JWT valid for one hour. Protected routes verify Bearer format, signing algorithm, signature, expiration and required claims. Incorrect credentials return a generic `401` response.
- **Ownership:** Update and delete operations match both the recipe ID and authenticated user ID in one database operation. Non-owned and nonexistent recipes return `404`. Updates enable Mongoose schema validators; invalid ObjectIds are rejected before database access.
- **Frontend authentication:** ProtectedRoute and token utilities handle missing, malformed and expired tokens. A reusable protected-request `401` handler clears the rejected token and redirects to login if that token is still stored. Token decoding in the browser is not signature verification.
- **Rate limiting:** Login is configured for 10 unsuccessful requests per client IP within a 15-minute window using an in-memory store; successful requests are excluded from the final count and excess attempts receive `429`. Enforcement was observed in development and production; correct separation of production client counters has not been established.
- **Logout:** Clears the browser token and updates navigation, but does not revoke an issued JWT on the server.
- **Configuration and errors:** Required backend environment variables are checked at startup; sensitive password/token logging was removed and error responses sanitized.

These are implemented safeguards, not a production security audit.

## Development Workflow and Deployment

The December 2026 refinement improves the existing application rather than rewriting it. I worked incrementally with task identifiers: identify the issue, define expected behaviour, implement, test, fix and retest, commit, deploy and verify.

| Component  | Production configuration                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| Frontend   | [Netlify](https://myrecipesaregood.netlify.app/) — automatic publishing from `prisca`                     |
| Backend    | [Render HTTP health endpoint](https://myrecipes-753k.onrender.com/health) — manually triggered deployment |
| Database   | MongoDB Atlas — dedicated production database and scoped database credentials                             |
| Repository | [pris1/MyRecipes](https://github.com/pris1/MyRecipes), development branch `prisca`                        |

### Environment Separation

| Environment       | Frontend API URL (`VITE_API_URL`)     | Database         |
| ----------------- | ------------------------------------- | ---------------- |
| Local development | `http://localhost:4000`               | `myrecipes_test` |
| Production        | `https://myrecipes-753k.onrender.com` | `MyRecipes`      |

Dedicated database service accounts restrict access to the respective environment's recipe and user collections. These are separate from application user accounts. Production credentials and JWT secrets remain on the backend, not in frontend environment variables or version control.

### Examples of Debugging and Release Verification

- **29 December — API URL fix (commit `3966593`):** Community Recipes failed in production because the component requested `localhost:4000`. I identified the failure in Chrome DevTools, replaced the hard-coded URL with `import.meta.env.VITE_API_URL`, checked all of `client/src` for remaining localhost references, built the client and verified the Netlify deployment.
- **30 December — SPA routing fix (commit `2180086`):** Direct links returned Netlify 404 pages even though in-app React Router navigation worked. I added `client/public/_redirects` with the rule `/*    /index.html    200`, confirmed it was copied into `client/dist` during the successful build, pushed the fix and verified the published Netlify deployment. Direct links to login, register and community recipes now open correctly.

These changes provided practical experience in debugging, data transformation, scenario-based testing, version control, environment configuration and deployment.

## Testing and Verification

Testing combined local development checks, live browser-based functional tests and direct API checks against both Express environments. Local security tests were performed on 29 December 2026; selected production security tests were repeated on 30 December using the deployed Render API.

I used manual API tests (Thunder Client), browser checks and request inspection (Chrome DevTools), direct model validation, positive/negative scenarios, password boundary checks, integration testing, regression retesting and smoke checks, comparing actual behaviour with expected results.

### Selected Results from the Refinement

| Area                                        | Observed result                                                                                                                                            |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Registration and login                      | Valid registration `201`, login `200`; invalid email, missing/empty fields, non-text inputs and password length violations `400`; duplicate email `409`    |
| Email normalization and invalid credentials | Uppercase email login succeeds; wrong password and unregistered email return generic `401`                                                                 |
| CRUD and recipe details                     | Created, read, updated and deleted recipes; public details accessible without authentication                                                               |
| Array validation and formatting             | Empty, blank or invalid ingredient/step arrays rejected; direct Mongoose model checks; ingredient commas preserved, blank lines removed and steps numbered |
| Recipe IDs                                  | Malformed ID `400`; valid but nonexistent ID `404`                                                                                                         |
| Protected navigation and logout             | Unauthenticated users redirected; logout returns user to login                                                                                             |
| Startup configuration                       | Missing required environment variables prevent startup                                                                                                     |

Blank-title and image-URL validation are implemented in create/update controllers; complete API-level coverage across both operations is not claimed.

### Direct Backend Security Tests — Development and Production

Thunder Client requests were sent to the local backend and the deployed Render API using two test accounts and disposable recipes in their respective databases. JWT checks used `GET /recipes/user`; rate limiting was tested on `POST /users/login`.

| Scenario                                            | Expected                                                  | Local (29 Dec)                     | Production (30 Dec)                                                                                              |
| --------------------------------------------------- | --------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Non-owner PUT to existing recipe                    | `404`                                                     | Passed                             | Passed                                                                                                           |
| Non-owner DELETE of same recipe                     | `404`                                                     | Passed                             | Passed                                                                                                           |
| GET after unauthorized modification attempts        | `200`, original recipe intact                             | Passed, checked after each attempt | Passed, checked after both attempts                                                                              |
| Owner PUT                                           | `200`                                                     | Passed                             | Not repeated via direct API; live UI update passed                                                               |
| Owner DELETE                                        | `200`                                                     | Passed                             | Passed                                                                                                           |
| GET after owner deletion                            | `404`                                                     | Passed                             | Passed                                                                                                           |
| Personal recipes without JWT                        | `401`, no token provided                                  | Passed                             | Passed                                                                                                           |
| Personal recipes with malformed JWT                 | `401`, invalid token                                      | Passed; `JsonWebTokenError` logged | Passed; `JsonWebTokenError` logged                                                                               |
| Personal recipes with expired JWT                   | `401`                                                     | Passed; `TokenExpiredError` logged | Not repeated                                                                                                     |
| Repeated failed logins                              | `429` at limit                                            | Passed                             | Passed; zero remaining attempts and reset headers observed                                                       |
| Separate rate-limit counters across client networks | One client's lockout must not block an independent client | Not tested                         | Inconclusive: phone also received the rate-limit message; independent network path was not verified conclusively |

In production, creating the disposable recipe also returned `201`. Its original title and contents remained intact after both non-owner requests; owner deletion returned `200` and a subsequent GET returned `404`. The test recipe was removed without intentionally altering the eight demo recipes.

The production rate-limit response showed a quota of 10 requests, a 900-second window and zero remaining requests. A follow-up test through an independent mobile network could not be completed. The observed enforcement does not establish correct per-client isolation or verify the exact Render proxy chain.

### Production MVP Verification — 29–30 December 2026

| Test                                  | Observed result                                                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Open application, register and log in | Production application and demo accounts work                                                                                    |
| My Recipes                            | Each account shows its own collection                                                                                            |
| Create and read recipe                | Newly created recipe appears; full details show image, title, category, ingredients, steps and author                            |
| Update own recipe                     | Corrected title displayed after saving                                                                                           |
| Delete own disposable recipe          | Removed; collection and pagination reflect deletion on refresh                                                                   |
| Public community browsing             | Eight demo recipes across three pages (3 / 3 / 2), without logging in                                                            |
| Next and Previous                     | Both directions work; boundary buttons disabled on first/last page                                                               |
| View another user's recipe            | Accessible while signed in; community cards have no Edit or Delete controls                                                      |
| Logout                                | Login/register navigation restored; public browsing remains available                                                            |
| Direct links (30 December)            | Login, register and community routes load after the Netlify routing fix; recipes appeared after an initial delay without refresh |

The listed user-facing checks passed. The direct-link verification does not separately establish refresh behaviour or the cause of the initial recipe-loading delay.

### Build, Startup and Dependency Checks

- Frontend production builds succeeded after the API URL and SPA routing fixes.
- Backend dependencies were updated, including bcrypt 6 and Mongoose 9. The reported backend production-dependency audit (`npm audit --omit=dev`) returned zero known vulnerabilities at the time of the check.
- Render deployed backend commit `0253633` with zero vulnerabilities reported during installation; the server started, connected to the database and responded to its HTTP health check.

The dependency audit covers known advisories within its scope, not application security. Testing is manual and selected, rather than exhaustive or an automated regression suite. See [Testing and Review Findings](docs/testing-and-review.md) for the recorded baseline review; subsequent fixes are documented in the commit history.

## Known Limitations and Future Improvements

| Area                                | Remaining work                                                                                                                                                                                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Responsive design and accessibility | Desktop-focused interface; improve responsive layouts, semantic HTML, form labels, keyboard navigation and colour contrast, then verify accessibility                                                                                                        |
| Search and pagination               | Add search and review bounded pagination parameters and filtered result counts; basic forward/backward pagination works                                                                                                                                      |
| Session management                  | JWTs are stored in browser `localStorage`, readable by page scripts; implement improved session management and consider server-side revocation                                                                                                               |
| Rate limiting                       | In-memory counters reset on restart; production blocks repeated attempts, but a second device also reported a lockout. Verify the independent network path, counter partitioning and Render reverse-proxy configuration before claiming per-client isolation |
| External functionality              | Favorites, Recipe of the Day and external recipe saving are not MVP requirements; review legacy save endpoint before enabling it                                                                                                                             |
| Maintenance                         | Add database readiness checks, continue dependency and configuration monitoring and review repository secrets                                                                                                                                                |
| Backend observations                | Mongoose warns about deprecated `new: true` update option; an earlier `SyntaxError` log was not investigated                                                                                                                                                 |
| Testing and security                | Add automated unit, integration and end-to-end testing; dedicated production security and accessibility reviews have not been completed                                                                                                                      |
| Loading feedback                    | Provide clearer feedback while the first recipe request is pending                                                                                                                                                                                           |
| Additional features                 | Image uploads, external recipe imports, recommendations and automated extraction                                                                                                                                                                             |

These are future improvements, not claims of currently supported functionality.

## Demo Data and Photo Credits

The live demo contains eight manually entered sample recipes across two fictitious demo accounts (six and two), created through the recipe entry workflow. The sample recipe text illustrates the application rather than representing real community users.

The original six recipe photos were sourced from Unsplash:

- Pancakes with strawberries — [Yulia Khlebnikova](https://unsplash.com/photos/pancakes-with-strawberry-on-white-ceramic-plate-Aa4p91tib58).
- Grilled chicken salad — [Shoeib Abolhassani](https://unsplash.com/photos/grilled-chicken-pieces-served-with-fresh-salad-and-vegetables-KqdeNDVdngU).
- Beef stew with herb dumplings (illustrative beef stew photo) — [Eric Zhu](https://unsplash.com/photos/beef-stew-served-on-dish-a-gPTenlS0U).
- Crispy vegetable samosas — [Iqbal Pohan](https://unsplash.com/photos/crispy-samosas-are-artfully-displayed-with-sauce-S6Jjml1YdB8).
- Carrot cake with cream cheese frosting — [Sofia Lasheva](https://unsplash.com/photos/a-delicious-carrot-cake-with-cream-cheese-frosting-and-nuts-32JVXRNA-z8).
- Sweet potato and red bean stew — [Svitlana](https://unsplash.com/photos/a-bowl-of-food-VAbBclifmvY).

The exact source pages and photographer credits for the two additional photos (Blueberry and Granola Yogurt Bowl; Mediterranean Pasta with Spinach and Olives) still need to be recorded. The photographs illustrate the recipes and are not presented as my own work.

## Author

**Pris** ([pris1](https://github.com/pris1))
