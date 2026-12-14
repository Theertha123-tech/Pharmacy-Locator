\## Day 1 – Nov 30

\- Set up GitHub repo, folder structure (server/src/{routes,controllers,models,middleware,config})

\- Initialized Express backend with a /health check route

\- Next: build out Express routes and middleware for the Pharmacy model






\## Day 2 – Dec 1

\- Added JSON + logging middleware to server.js

\- Added two test GET routes (/ and /api/test)

\- Verified all routes respond correctly and log properly

\- Next: plan API routes for Pharmacy (GET, POST, PUT, DELETE)








## Day 3 - Dec 2, 2026

* Planned and stubbed out all 5 Pharmacy CRUD routes (GET all, GET by id, POST, PUT, DELETE) with Express Router + controller pattern
* Tested all 5 routes in Postman — all returning correct status codes and stub JSON responses
* Next: Day 4 — connect Express app to MongoDB Atlas





\## Day 4 — MongoDB Atlas Setup

Date: 2026-12-05

\- Created MongoDB Atlas account, organization, and project

\- Built a free M0 cluster (pharmay-cluster)

\- Created a database user and configured network access

\- Connected Express backend to MongoDB Atlas using Mongoose

\- Stored connection string securely in .env (added to .gitignore)

\- Verified connection: server logs "MongoDB connected"



Next: Day 5 — Mongoose schemas and models (create Pharmacy schema)







\## Day 5 — Pharmacy Schema

Date: 2026-12-05



\- Created models/Pharmacy.js with Mongoose schema

\- Fields: name, address, location (GeoJSON Point), hours, contact (phone, email)

\- Added 2dsphere index for future geospatial queries



Next: Day 6 — CRUD operations (Create and Read)











\## Day 6 — CRUD: Create and Read

Date: 2026-12-05



\- Implemented createPharmacy, getAllPharmacies, getPharmacyById in pharmacyController.js

\- Tested all three via curl with a JSON file (body.json) due to PowerShell quoting issues

\- Confirmed data persists correctly in MongoDB Atlas



Next: Day 7 — CRUD operations (Update and Delete)












\## Day 7 — Complete and Test All CRUD Routes

Date: 2026-12-05



\- Implemented updatePharmacy and deletePharmacy in pharmacyController.js

\- Tested all 5 CRUD operations via curl: Create, Read (all), Read (by ID), Update, Delete

\- Fixed a stale Node process issue that was serving old stub code after edits

\- Used JSON files (body.json, update.json) with curl.exe to work around PowerShell quoting issues



Next: Day 8 — MongoDB geospatial data and 2dsphere indexes











\## Day 8 — Geospatial data + 2dsphere index

\- Updated Pharmacy schema: `location` field now stores GeoJSON

&#x20; (`{ type: "Point", coordinates: \[lng, lat] }`) instead of plain lat/lng.

\- Added `2dsphere` index on `location` for geospatial queries.

\- Updated `createPharmacy` controller to accept `lat`/`lng` in the request

&#x20; body and convert them into GeoJSON before saving.

\- Updated `updatePharmacy` controller to handle `lat`/`lng` updates the

&#x20; same way.

\- Verified in Postman: POST to `/api/pharmacies` returns 201 with

&#x20; `location.coordinates` correctly stored as `\[lng, lat]`.

\- Verified index via Atlas Data Explorer → pharmacies collection →

&#x20; Indexes tab → confirmed `location\_2dsphere` index exists alongside

&#x20; default `\_id` index.

\- Next: Day 9 — build `$near` nearby-pharmacy endpoint.










## Day 9 — Geospatial Queries using $near

**Study:** Learned how MongoDB geospatial queries work using `$near` and `$geometry`, 
including how `$maxDistance` filters results by distance (in meters) from a given point.

**Build:**
- Added `getNearbyPharmacies` controller function in `pharmacyController.js` using 
  `Pharmacy.find()` with `$near`, `$geometry`, and `$maxDistance`.
- Added `GET /api/pharmacies/nearby` route in `pharmacyRoutes.js`, placed **before** 
  the `/:id` route to avoid route-matching conflicts.
- Endpoint accepts `lat`, `lng`, and optional `maxDistance` (defaults to 5000m) as 
  query parameters.
- Added validation: returns 400 if `lat`/`lng` are missing.
- Added error handling: returns 500 with error message on server/query failure.

**Status:** Endpoint built and wired up. Not yet tested with real data.

**Next:** Day 10 — add sample pharmacy documents and test the nearby-pharmacy 
endpoint with real coordinates to confirm `$near` returns correctly sorted, 
distance-filtered results.





## Day 10 — Query Parameters and Coordinates (2026-12-09)

### What I did
- Tested the `/api/pharmacies/nearby` endpoint using real query parameters (`lat`, `lng`, `maxDistance`) instead of hardcoded values.
- Verified the endpoint in Postman with coordinates near Trivandrum (lat=8.5241, lng=76.9366, maxDistance=5000).
- Confirmed "City Pharmacy" (seeded on Day 12... actually Day 6/12 seed data) returns correctly within range — 200 OK.
- Verified missing `lat`/`lng` returns a 400 error with a clear message.
- Confirmed route ordering: `/nearby` is registered before `/:id` in pharmacyRoutes.js, so it doesn't get swallowed by the id route.

### Issues fixed
- Found and removed a duplicate `const Pharmacy = require(...)` in pharmacyController.js that would have thrown a SyntaxError on server start.

### Still to verify
- [ ] Confirm results are sorted by distance (closest first) — need to seed 2–3 pharmacies at varying distances to see this clearly.
- [ ] Test a location far from any seeded pharmacy to confirm empty array (not an error) is returned.

### Next (Day 11)
- Centralized Express error handling (try/catch consolidation + error-handling middleware) so routes don't each repeat their own res.status(500) boilerplate.




## Day 11 — Express Error Handling (try/catch and middleware) (2026-12-09)

### What I did
- Created `server/utils/AppError.js` — a custom error class that carries an HTTP status code.
- Created `server/utils/catchAsync.js` — a wrapper that removes the need for try/catch in every controller by forwarding async errors to Express automatically.
- Created `server/middleware/errorHandler.js` — a single centralized error-handling middleware (4-param signature) that formats all error responses consistently as `{ success: false, error: message }`.
- Rewrote `pharmacyController.js`: every function now uses `catchAsync()` instead of try/catch, and all "not found" / validation errors now use `next(new AppError(message, statusCode))` instead of manually repeating `res.status(...).json(...)`.
- Wired `errorHandler.js` into `server.js`: added a catch-all middleware for unknown routes (returns a clean 404 instead of Express's default HTML error page), and registered `errorHandler` as the final middleware after all routes.

### Issues fixed
- `catchAsync.js` and `AppError.js` were initially created loose inside `server/` instead of inside `server/utils/`, causing `Cannot find module '../utils/catchAsync'`. Fixed by creating the





## Day 12 — Seed Data
- Learned: seed data strategies
- Built: created `scripts/seedPharmacies.js`, seeded 12 sample pharmacies
  (Thiruvananthapuram area) into MongoDB via Mongoose; verified via console
  output (connected, cleared old data, inserted 12 docs, disconnected)

**Next up:** Day 13 — API testing with Postman (test all pharmacy endpoints)



## Day 13 — API Testing with Postman
- Learned: API testing with Postman
- Built/Tested: GET all, GET by id, POST, PUT, DELETE, and nearby-pharmacy
  endpoints — all returning correct status codes and data; verified error
  handling for bad ids and missing fields



## Day 14 — Review and Catch-up
- Reviewed all Week 2 work: pharmacy CRUD routes, geospatial 2dsphere index,
  $near nearby-search endpoint, centralized error handling, seed data
- Re-ran full Postman test suite (CRUD + error cases) — all passing, no
  issues found
- No bugs to fix this session

**Week 2 Milestone reached:** Backend can store pharmacies and return
nearby pharmacies using sample coordinates



## Day 15
- Installed bcrypt, resolved install-scripts warning (approved + rebuilt)
- Verified bcrypt hashing and comparison work correctly
- Created User schema (name, email, password, timestamps)
- Next: Day 16 - JWT basics, signup and login APIs