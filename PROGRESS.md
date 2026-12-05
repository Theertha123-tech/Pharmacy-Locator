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

