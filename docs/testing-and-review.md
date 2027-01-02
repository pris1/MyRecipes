# Testing and review — MyRecipes

## MR-01 Baseline (before fixes)

**Date:** 27 December 2026
**Branch:** `prisca` (baseline commit `7f32f6f`)
**Purpose:** record how the application behaves *before* any fixes, so every later fix can be verified against the same tests.

### Test environment

| Item | Value |
|---|---|
| Frontend | React + Vite, `http://localhost:5173` |
| Backend | Node.js + Express, `http://localhost:4000` |
| Database | MongoDB Atlas, separate test database `myrecipes_test` (production data in `MyRecipes` untouched) |
| Database user | `myrecipes_test_user`, `readWrite` on `myrecipes_test.users` and `myrecipes_test.recipes` only |
| Test users | `TestUserA` (`testa@example.com`), `TestUserB` (`testb@example.com`), fake data only |
| Browser | Chrome + DevTools (Network: Fetch/XHR, cache disabled), desktop and 412 px width |
| Evidence | Browser screen, DevTools Network status and response, Atlas Data Explorer |

### Available scripts

| Project | Scripts | Notes |
|---|---|---|
| Backend | `start` | No `dev`, no `lint` script, no real tests (`test` is a placeholder) |
| Client | `dev`, `build`, `lint`, `preview` | No tests |

### Results by test

| # | Test | Expected | Actual | Status |
|---|---|---|---|---|
| 1 | Start backend + frontend | Both start, DB connected | "Server is listening on port 4000", "Database is connected", Vite ready | ✅ Pass |
| 2 | Community, empty database | Empty state, no pagination | `GET /recipes` → 200, `totalPages: 0`; page shows "Page 1 of 0", Next enabled, no message | ⚠️ Partial |
| 3 | Register user A | 201, user stored, hashed password | `POST /users/register` → 201 Created; user in `myrecipes_test.users`; password is a bcrypt hash (`$2b$10$…`); unique email index present; no confirmation message on screen | ✅ Pass (UX note) |
| 4 | Login user A | Redirect, username in navbar | Redirect to `/my-recipes`; navbar shows "Welcome TestUserA!"; `GET /recipes/user` → 200 | ✅ Pass |
| 5 | Login attempt that returned 404 | Generic 401 for any failed login | `POST /users/login` → 404 observed. Probable cause: an unknown email returns 404 while a wrong password returns 401 (from code review), which would reveal which emails are registered. Not yet tested deliberately with a known unknown email and a wrong password | ⚠️ Potential issue |
| 6 | Create recipe without touching dropdowns | Recipe saved | "Please fill in all required fields."; no request sent | ❌ Fail |
| 7 | Create recipe with dropdowns re-selected and image URL | 201, recipe saved | "Recipe is added successfully"; recipe in `myrecipes_test.recipes`; `author` = TestUserA's `_id` | ✅ Pass (with workaround) |
| 8 | Ingredients and steps structure | Arrays with one item per ingredient/step | `ingredients: Array (1)`, `steps: Array (1)`; all text stored as one item | ❌ Fail |
| 9 | View recipe | Bulleted ingredients, numbered steps | One bullet and one numbered step containing all text; title/image card partly hidden under navbar; broken image for a non-image URL | ❌ Fail |
| 10 | Update own recipe (A) | 200, data saved | Saved; `updatedAt` changed, `_id`/`author` unchanged; arrays still one item (line breaks inside one string) | ✅ Pass (data note) |
| 11 | Create after a long session (logged in about 2 hours earlier) | Redirect to login with a clear message | `POST /recipes/create` → 401; navbar still showed the user as logged in; message "An error occurred. Please try again."; worked again after a new login. Consistent with token expiry (the JWT expires after 1 hour), not yet confirmed by decoding the token | ❌ Fail (cause suspected) |
| 12 | Logout | Logged-out navbar | Navbar switches to Login/Register; greeting shows "Welcome !" | ✅ Pass (UX note) |
| 13 | Open `/add-recipe` while logged out | Redirect to login | Page opens | ❌ Fail |
| 14 | Open `/my-recipes` while logged out | Redirect to login | Page opens with "Error fetching recipes" (API refuses data) | ❌ Fail (data protected) |
| 15 | User B's own list | A's recipe not listed | "No recipes found for this author" | ✅ Pass |
| 16 | **User B updates User A's recipe** | 403 or 404, no change | Edit form opens for B; update saved: `recipeTitle` became "Tomato Pasta - Edited by User B", `author` still A | ❌ **Fail — High severity** |
| 17 | User B deletes User A's recipe | 403 or 404, no change | Not tested. Suspected to fail for the same reason as test 16 (no owner filter in `deleteRecipe`, from code review) | ⏳ Not tested |
| 18 | Search in My Recipes (`Chocolate`) | No results | Recipe still shown; every response identical (0.9 kB) → backend ignores `search` | ❌ Fail |
| 19 | Search in Community (`chocolate` / `Basil`) | Filtered results, correct count | `chocolate` → no cards ✅; `Basil` → recipe found ✅; but "Page 1 of 1" and no empty-state message | ⚠️ Partial |
| 20 | Search requests | One request per search | One request per keystroke: 19 requests captured while deleting and retyping the search term | ❌ Fail |
| 21 | Delete own recipe (A) | 200, removed everywhere | `DELETE` → 200 with `deletedId`; removed from list; `recipes` collection 0 documents | ✅ Pass |
| 22 | Mobile 412 px | Usable layout | Navbar cut off (Community Recipes and Logout unreachable); search row and footer overflow | ❌ Fail |

### Root causes found

| Finding | Cause (traced in code or data) | Ticket |
|---|---|---|
| B can edit A's recipe | `updateRecipe` reads `userId` but uses `findByIdAndUpdate` without an owner filter | MR-04 |
| Form rejects valid-looking input | `recipeCategory` and `sourceType` start as `''`; selects have no `''` option, so the browser shows the first option while state stays empty (`AddRecipe.jsx` lines 7–15, 53–56) | MR-06 |
| Image required in form | `if (!recipeInfo.recipeImage)` (lines 57–60), while the backend treats it as optional | MR-06 |
| Vague error message | Per-field `formErrors` are collected but only one general message is shown | MR-06 |
| One item per array | Add form uses single-line inputs; Edit textareas send one string; nothing splits on line breaks before saving | MR-05 |
| "Page 1 of 0" / "Page 1 of 1" with no results | Backend returns `totalPages: 0`; count does not apply the search filter; frontend always shows pagination | MR-08 |
| Expired session not detected | Navbar decodes the token without checking `exp`; 401 responses are not handled | MR-03 |

### Lint baseline

`npm run lint` (client): 120 problems (26 errors, 94 warnings).

- All 26 errors come from `client/tests/` (vendored Jasmine library and a practice spec), which is not application code and will be removed (MR-02/MR-12).
- Application code: 0 errors, 6 warnings:
  - `react-hooks/exhaustive-deps` in `CommunityRecipesFromAllUsers.jsx`, `EditRecipe.jsx`, `GetRecipesByAuthor.jsx`
  - unused `handleEditClick` in `GetRecipesByAuthor.jsx`
  - unused `useState` and `useEffect` imports in `Navbar.jsx`

Backend: no lint script yet.

### Build baseline

`npm run build` (client): succeeds in about 2 seconds (115 modules; JS bundle 280 kB, 91 kB gzipped; CSS 8 kB).

A successful build does not yet prove that the production version works: the live API URL, CORS for the deployed frontend and production-only behaviour still need to be tested after deployment (MR-08, MR-15).

### What already works well

- Passwords hashed with bcrypt (10 salt rounds); no password or hash returned by the API.
- Email uniqueness enforced by a unique index.
- Recipe author set by the backend from the verified token, not from the form.
- Protected API routes return 401 without a valid token.
- Recipe detail shows only the author's username (`populate('author', 'username')`).
- Delete returns the deleted ID, and the list updates without a reload.
- Separate test database and least-privilege database user for local development.

### Retest plan

After each fix, repeat the related tests above and record the new result next to the baseline. The fix for MR-04 is verified when tests 16 and 17 return 403 or 404 (one consistent policy) and the database is unchanged.

### Not yet tested

- Multi-page pagination (needs more than 3 recipes) — deferred to MR-08.
- Delete confirmation behaviour (Cancel keeps the recipe) — not verified.
- Deliberate login tests: unknown email and wrong password (test 5).
- Token expiry confirmed by decoding the token (test 11).
- User B deleting User A's recipe (test 17).
