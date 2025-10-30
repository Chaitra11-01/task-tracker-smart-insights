1. Architecture & Database Rationale

Database: Used SQLite for zero-configuration setup, ideal for a mini-project.

Schema: Employed a single `tasks` table with focused indexing on `status`, `priority`, and `due_date` to optimize filtering and the performance of insight queries..

2. Backend API Design (Node.js/Express)

Separation of Concerns: Split logic into two distinct routes: `/tasks` (CRUD) and `/insights` (reporting) for clear maintainability.

Validation: Implemented basic server-side validation to ensure required fields and restricted values (e.g., `'High'`, `'Medium'`, `'Low'`) are enforced before database insertion/update.

Data Access: Used `better-sqlite3` for synchronous, straightforward database interaction.

3. Smart Insights Logic

The `/insights` endpoint computes metrics (open task count, due soon count, dominating priority) using three targeted aggregate DB queries.


4. Frontend Integration

Used Vanilla JavaScript/HTML for the client to demonstrate clean, direct consumption of the REST API without relying on framework complexity.
