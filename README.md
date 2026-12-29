# MyRecipes

A full-stack MERN application for storing, organizing, retrieving and managing recipes in one place.

**Project status:** Core MVP implemented and manually tested locally. Live deployment for this release has not yet been verified.

## Project Overview and Motivation

MyRecipes was inspired by the challenge of keeping recipes organized across handwritten notebooks, cookbooks, emails and websites. The application brings recipes together in a personal collection and a shared, read-only community collection, making them easier to find and manage.

I originally developed MyRecipes in 2025 during my full-stack development training. In December 2026, I revisited the project to review the existing implementation, strengthen its technical foundations and improve the core user experience.

### MVP Scope

The MVP focuses on manual recipe entry and a complete recipe management workflow: Create, Read, Update and Delete (CRUD), with authentication, ownership-based authorization and public recipe discovery. Core recipe management, authentication, ownership-based authorization and input validation take priority over additional functionality. Other recipe import methods, image uploads and automated recipe extraction are outside the current MVP scope.

## Current Features

- User registration, login and logout.
- Personal recipe collections for authenticated users.
- Creating, viewing, editing and deleting recipes, with modifications restricted to the recipe owner.
- Public, read-only community recipes and recipe detail pages.
- Pagination for recipe collections.
- Recipes containing a title, category, ingredients, preparation steps and an optional image URL.
- One-item-per-line entry for ingredients and preparation steps, with ingredient bullets and numbered instructions on the recipe detail page.
- Protected frontend pages and authenticated backend endpoints.

<!--
After saving the three screenshot files in docs/screenshots/, remove this
comment's opening and closing markers to enable the gallery.

## Application Screenshots

### My Recipes
![My Recipes: recipe cards, action buttons and pagination](docs/screenshots/my-recipes.png)

### View Recipe
![Recipe details: image, ingredient list and preparation instructions](docs/screenshots/view-recipe.png)

### Add Recipe
![Add Recipe: recipe creation form](docs/screenshots/add-recipe.png)
-->

## Technology Stack

| Technology                        | Purpose                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| JavaScript, React, Vite           | Frontend development                                                                          |
| Figma                             | Wireframing and UI design                                                                     |
| React Router                      | Client-side navigation                                                                        |
| Axios                             | HTTP requests from the frontend                                                               |
| HTML and CSS                      | Page structure and styling                                                                    |
| Node.js and Express               | Backend runtime and REST API                                                                  |
| MongoDB and Mongoose              | Database, data modelling and validation                                                       |
| JSON Web Tokens (JWT), jwt-decode | Token-based authentication and client-side token decoding                                     |
| bcrypt                            | Password hashing                                                                              |
| express-rate-limit                | Login rate limiting                                                                           |
| dotenv                            | Backend environment configuration                                                             |
| Git and GitHub                    | Version control                                                                               |
| Thunder Client                    | Manual REST API testing                                                                       |
| Chrome DevTools                   | Inspecting browser requests, responses and application behaviour during testing and debugging |
| Trello                            | Project planning                                                                              |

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
│   ├── utils/               # Reusable recipe validation
│   ├── server.js            # Express entry point
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/      # React components, including ProtectedRoute
│   │   └── utils/           # Token handling and recipe data transformation helpers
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

| Variable      | Description                                                                               |
| ------------- | ----------------------------------------------------------------------------------------- |
| `MONGODB_URI` | Required MongoDB connection string                                                        |
| `SECRET_KEY`  | Required JWT signing and verification secret; use a strong, independently generated value |
| `SALT_ROUNDS` | bcrypt cost factor; defaults to 10                                                        |
| `PORT`        | Backend HTTP port; defaults to 4000                                                       |

The server checks for the required variables at startup. The values above are placeholders, not usable credentials. Keep actual environment files, passwords, signing secrets and tokens out of version control. Use a separate test database and credentials from production.

Create a `client/.env` file for the frontend API base URL:

```dotenv
VITE_API_URL=http://localhost:4000
```

The Vite environment variable is used by recipe components to configure API requests. Remaining hard-coded local URLs must be checked before deployment. Variables prefixed with `VITE_` are included in the frontend build and must not contain secrets.

### Running the Application

From the project root, start the backend in one terminal:

```bash
npm --prefix backend start
```

In a second terminal, start the frontend:

```bash
npm --prefix client run dev
```

| Service                  | Local address                  |
| ------------------------ | ------------------------------ |
| Frontend                 | `http://localhost:5173`        |
| Backend API              | `http://localhost:4000`        |
| HTTP server health check | `http://localhost:4000/health` |

The backend must be running and connected to MongoDB for database-backed operations. The current health endpoint checks that the HTTP server responds; it is not yet a database readiness check.

### Available Scripts

Run these commands from the project root.

| Command                           | Purpose                                       |
| --------------------------------- | --------------------------------------------- |
| `npm --prefix backend start`      | Start the backend                             |
| `npm --prefix client run dev`     | Start the Vite development server             |
| `npm --prefix client run build`   | Create the frontend production build          |
| `npm --prefix client run lint`    | Run ESLint on the frontend                    |
| `npm --prefix client run preview` | Preview the frontend production build locally |

## Application Routes

| Page                                            | Access                                                       |
| ----------------------------------------------- | ------------------------------------------------------------ |
| Home, Register, Login                           | Public                                                       |
| Community Recipes and individual recipe details | Public                                                       |
| My Recipes (`/my-recipes`)                      | Authenticated                                                |
| Add Recipe (`/add-recipe`)                      | Authenticated                                                |
| Edit Recipe (`/edit-recipe/:id`)                | Authenticated; the backend permits updates only by the owner |

React route protection improves navigation and access management for users. The backend independently enforces authentication and recipe ownership.

## REST API

### Users

| Method | Endpoint          | Access               | Description                    |
| ------ | ----------------- | -------------------- | ------------------------------ |
| POST   | `/users/register` | Public               | Register a new account         |
| POST   | `/users/login`    | Public, rate limited | Authenticate and receive a JWT |

### Recipes (Core MVP)

| Method | Endpoint              | Access        | Description                                     |
| ------ | --------------------- | ------------- | ----------------------------------------------- |
| GET    | `/recipes`            | Public        | Retrieve community recipes with pagination      |
| GET    | `/recipes/user`       | Authenticated | Retrieve the user's own recipes with pagination |
| GET    | `/recipes/:id`        | Public        | Retrieve an individual recipe                   |
| POST   | `/recipes/create`     | Authenticated | Create a recipe                                 |
| PUT    | `/recipes/update/:id` | Recipe owner  | Update a recipe                                 |
| DELETE | `/recipes/delete/:id` | Recipe owner  | Delete a recipe                                 |

`GET /health` is a public HTTP server health check. The legacy `POST /recipes/save-recipe-of-the-day` route described in the original implementation is outside the core MVP; it is not presented as supported functionality.

Protected endpoints expect an authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Response Codes

| Status | Meaning                                                                                                                                                          |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 200    | Successful retrieval, login, update or deletion                                                                                                                  |
| 201    | Successful registration or recipe creation                                                                                                                       |
| 400    | Invalid input covered by server validation, such as a malformed recipe ID, blank title, invalid ingredient or step arrays, invalid category or invalid image URL |
| 401    | Missing or invalid authentication, or incorrect login credentials                                                                                                |
| 404    | Resource or route not found; also used for non-owned recipe modification requests                                                                                |
| 409    | Duplicate email registration                                                                                                                                     |
| 429    | Login rate limit exceeded                                                                                                                                        |
| 500    | Unexpected server error; the client receives a generic message                                                                                                   |

## Database Design

The application defines two primary Mongoose models: `User` and `Recipe`.

### User

| Field                    | Description                                                               |
| ------------------------ | ------------------------------------------------------------------------- |
| `_id`                    | MongoDB document identifier                                               |
| `username`               | Required display name, stored trimmed                                     |
| `email`                  | Required email, normalized to lowercase and declared unique in the schema |
| `password`               | Stored bcrypt password hash                                               |
| `role`                   | `user` or `admin`; defaults to `user`                                     |
| `favorites`              | Array of recipe ObjectId references; outside the current MVP              |
| `createdAt`, `updatedAt` | Mongoose timestamps                                                       |

Public registration assigns the `user` role. Administrative functionality is not part of this MVP.

### Recipe

| Field                    | Description                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `_id`                    | MongoDB document identifier                                                                       |
| `recipeTitle`            | Required, trimmed recipe name; blank titles are rejected                                          |
| `recipeCategory`         | Breakfast, Lunch, Dinner, Dessert, Soup or Snack                                                  |
| `ingredients`            | Non-empty array of non-blank ingredient strings                                                   |
| `steps`                  | Non-empty array of non-blank preparation instruction strings                                      |
| `recipeImage`            | Optional HTTP or HTTPS image URL                                                                  |
| `sourceType`             | Set by the server to `typing` for manual entry; other classifications are outside the current MVP |
| `author`                 | Required ObjectId reference to `User`                                                             |
| `createdAt`, `updatedAt` | Mongoose timestamps                                                                               |

### Recipe Data Transformation and Validation

The MVP uses manual entry. Ingredients and preparation steps are entered one item per line in textareas, transformed into arrays of strings and stored in MongoDB. Meaningful punctuation, including commas inside an ingredient, is preserved.

```text
Textarea (multiline string)
        │ textToArray()
        ▼
Array of strings (JSON request)
        │ controller validation and Mongoose schema validation
        ▼
MongoDB
        │ REST API response
        ├── View: render ingredients as bullets and steps as a numbered list
        └── Edit: arrayToText() converts arrays back into multiline strings
```

The frontend performs input checks and normalization to support the user. The backend validates raw ingredient and step arrays before Mongoose type casting, and Mongoose also applies schema validation where enabled. Client-side checks are not a substitute for server-side validation.

### Relationships and Data Minimization

One user can create many recipes. Each recipe references its creator through the `author` field. The relationship supports personal recipe retrieval and ownership checks.

When retrieving a single recipe, the controller uses Mongoose `populate()` with a field selection:

```javascript
const recipe = await Recipe.findById(id).populate('author', 'username');
```

This resolves the author reference while limiting the returned author fields to the username and the identifier included by default. It avoids exposing the author's email and password hash in that populated response.

## Authentication, Authorization and Security

The application implements a custom authentication workflow using bcrypt, signed JWTs and Express middleware.

**Registration.** The server validates required fields and input types, normalizes usernames and email addresses, checks email format and length, requires a minimum of 15 password characters for new accounts, rejects passwords exceeding 72 UTF-8 bytes, checks for duplicate emails and hashes the password before saving the user.

**Login and token verification.** The server compares the supplied password with the stored hash and, on success, returns a signed JWT valid for one hour. Protected routes use middleware to verify the Bearer token format, expected signing algorithm, signature, expiration and required claims. Incorrect credentials receive a generic login error message.

**Access control.** Recipe updates and deletions match both the recipe ID and the authenticated user's ID in a single database operation. Non-owned and nonexistent recipes return the same `404` response for these operations. Update operations also enable Mongoose schema validation. Invalid MongoDB recipe identifiers are rejected before database access.

**Frontend authentication.** A reusable protected route component and token validation utilities handle missing, malformed and expired tokens during navigation. Protected recipe requests use a reusable handler for `401` responses: when the rejected token is still the stored token, the client clears it and redirects to login. Frontend token decoding is not a substitute for backend signature verification or authorization.

**Login rate limiting.** The login endpoint applies a per-client rate limit of 10 unsuccessful requests in a 15-minute window using an in-memory store. Successful requests are excluded from the count. Requests over the limit receive `429` responses.

**Logout.** Logging out clears the token from browser storage and updates navigation. It does not revoke a previously issued token on the server.

**Configuration and error handling.** The refinement work removed sensitive password and token logging, sanitized backend error responses and added startup checks for missing required environment variables.

These are implemented safeguards, not a claim that the application has completed a production security assessment.

## Development Workflow

The original project was developed in 2025. The December 2026 refinement work focuses on improving the existing implementation rather than rewriting the application.

During the December 2026 refinement, I worked incrementally on the existing application using task identifiers and focused changes. The workflow was:

1. **Identify the problem or requirement:** Review existing functionality and identify areas requiring improvement.
2. **Define expected behaviour:** Predict the expected outcomes and prepare positive and negative test scenarios.
3. **Implement the solution:** Make focused changes to the frontend, backend or database model. This included analysing and improving the existing update and delete functionality.
4. **Test the implementation:** Perform manual API, browser functional, authorization and data-validation tests using Thunder Client, Chrome DevTools and direct model checks as appropriate.
5. **Fix and retest:** Investigate unexpected behaviour, correct identified issues and retest affected functionality.
6. **Commit changes:** Track related changes with Git and GitHub and use descriptive, task-linked commit messages.
7. **Deploy and verify:** Deploy the frontend and backend and verify core functionality in the live environment.

The first six steps were applied during the MVP refinement. Live deployment verification is pending. This project gave me practical experience in debugging, data transformation, scenario-based testing, version control and improving an existing codebase.

## Testing and Verification

Testing was conducted manually using a separate local test database. I defined test scenarios, predicted the expected behaviour, executed the tests and compared actual responses with expected outcomes.

### Testing Approach

| Technique                         | Application in MyRecipes                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Positive testing                  | Valid registration, login and recipe operations                                                             |
| Negative testing                  | Invalid credentials, invalid inputs, missing tokens and unauthorized requests                               |
| Boundary-value checks             | Password length limits                                                                                      |
| Manual API testing                | Sending REST requests and checking HTTP status codes and responses in Thunder Client                        |
| Frontend functional testing       | Checking forms, navigation, recipe cards and CRUD through the browser                                       |
| Backend and authorization testing | Checking controller validation, authenticated endpoints and recipe ownership                                |
| Schema validation checks          | Checking Mongoose model validation for ingredient and step arrays                                           |
| Integration testing               | Exercising recipe workflows across React, Express and MongoDB                                               |
| Regression checks                 | Retesting affected functionality after changes                                                              |
| Smoke checks                      | Checking builds, application startup and basic functionality during refinement; repeat for the live release |

Chrome DevTools was also used for browser-side testing and debugging, including examining request/response behaviour and authentication state. These activities were manual checks rather than an automated test suite or formal security assessment.

### Selected Observed Test Results

The following are examples recorded during the refinement work:

| Area                                   | Observed result                                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Valid registration and login           | `201` and `200` respectively                                                                                                         |
| Invalid registration inputs            | `400` for invalid email, missing/empty fields, non-text inputs and password length violations                                        |
| Duplicate registration                 | Duplicate email rejected (`409`)                                                                                                     |
| Email normalization                    | Login succeeds using an uppercase version of the registered email                                                                    |
| Incorrect credentials (Thunder Client) | Generic `401` responses for an existing test account with a wrong password and for an unregistered email                             |
| Protected API requests                 | Missing or malformed authentication rejected                                                                                         |
| Repeated failed login attempts         | `429` after the configured limit                                                                                                     |
| Core CRUD workflow                     | Created, retrieved, updated and deleted recipes using the application and API checks                                                 |
| Recipe ownership                       | Owner-scoped modification works; non-owner modification requests are rejected                                                        |
| Recipe array validation                | Empty, blank or invalid ingredient/step array inputs tested and rejected                                                             |
| Recipe field validation                | Blank titles and invalid image URLs rejected with `400` in the reported checks                                                       |
| Ingredient and step formatting         | Commas within an ingredient are preserved; blank lines are removed; ingredients appear as bullets and instructions as numbered steps |
| Schema validation                      | Ingredient and step array validation checked directly with Mongoose models                                                           |
| Recipe identifiers                     | Invalid IDs return `400`; a valid but nonexistent ID returns `404`                                                                   |
| Public recipe details                  | Existing recipe can be retrieved without authentication                                                                              |
| Frontend navigation and logout         | Protected pages redirect unauthenticated visitors; logout returns the user to the login page                                         |
| Startup configuration                  | Missing required environment variables prevent startup                                                                               |

These observations describe selected manual checks, not exhaustive test coverage. Final live smoke testing and dependency and deployment verification remain pending. A dedicated accessibility review is outside the current MVP.

See [Testing and Review Findings](docs/testing-and-review.md) for the recorded baseline review. The development commit history documents subsequent fixes.

## Responsive Design and Accessibility

The original wireframes and current interface are primarily designed for desktop use. Dedicated responsive layout improvements, semantic HTML improvements and accessibility verification (including form labels, keyboard navigation and colour contrast) are planned future improvements and were not completed as part of this MVP.

## Known Limitations and Remaining Release Work

- Pagination is implemented. Search and more comprehensive pagination checks (including bounded parameters and result counts) are outside the verification completed for this MVP.
- Frontend API URLs, cross-origin configuration and production environment settings require final deployment verification.
- JWTs are stored in browser `localStorage`, which is readable by scripts running on the page. Logout is local rather than server-side token revocation.
- Login rate limit counts are held in memory and reset on server restart. Deployment behind a reverse proxy requires verified configuration.
- Favorites is hidden from the navigation. Favorites and Recipe of the Day are unfinished features outside the agreed MVP.
- The interface is desktop-focused; responsiveness, semantic HTML improvements and accessibility verification are future work.
- Dependency audit findings, final live smoke testing, database readiness checks and deployment configuration need further attention.
- Verification to date is manual and does not constitute a complete automated regression suite or a production security audit.

## Future Improvements

Potential improvements beyond the completed core MVP include:

- Responsive layouts for different screen sizes.
- Better semantic HTML and a dedicated accessibility review.
- Automated unit, integration and end-to-end testing.
- Search and more comprehensive pagination checks.
- Session-management improvements and database readiness checks.
- Favorites, image uploads and recipe import from external sources.
- Recipe recommendations and automated recipe extraction.

These are future possibilities, not currently supported MVP features.

## Documentation and Demo Photography

The `docs/` directory contains the baseline testing and review findings. The development commit history records incremental fixes.

The six demo recipes were entered manually into the local application. The recipe text is sample content for the demonstration. Their photographs are sourced from Unsplash under the free Unsplash licence:

- Pancakes with strawberries — [Yulia Khlebnikova](https://unsplash.com/photos/pancakes-with-strawberry-on-white-ceramic-plate-Aa4p91tib58).
- Grilled chicken salad — [Shoeib Abolhassani](https://unsplash.com/photos/grilled-chicken-pieces-served-with-fresh-salad-and-vegetables-KqdeNDVdngU).
- Beef stew with herb dumplings (illustrative beef stew photograph) — [Eric Zhu](https://unsplash.com/photos/beef-stew-served-on-dish-a-gPTenlS0U).
- Crispy vegetable samosas — [Iqbal Pohan](https://unsplash.com/photos/crispy-samosas-are-artfully-displayed-with-sauce-S6Jjml1YdB8).
- Carrot cake with cream cheese frosting — [Sofia Lasheva](https://unsplash.com/photos/a-delicious-carrot-cake-with-cream-cheese-frosting-and-nuts-32JVXRNA-z8).
- Sweet potato and red bean stew — [Svitlana](https://unsplash.com/photos/a-bowl-of-food-VAbBclifmvY).

The photos illustrate the demo recipes and are not presented as my own food photography.

## Deployment

The intended deployment setup uses Netlify for the React frontend, Render for the Express backend and MongoDB Atlas for the database.

Before public release, verify repository history for sensitive credentials, configure the production environment and allowed frontend origin, and test the deployed registration, login and CRUD workflows. Demo recipes will need to be recreated or safely transferred to the separate live database. Live demo links will be added after the release checks have been completed.

The current MVP runs locally and is not presented as a production-audited application.

## Author

**Pris** ([pris1](https://github.com/pris1))
