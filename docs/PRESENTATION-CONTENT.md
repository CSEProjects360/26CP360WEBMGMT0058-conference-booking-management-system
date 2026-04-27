# Presentation Content

## Project

Conference Booking Management System

## Slide 1: Title

Conference Booking Management System

Final Year Major Project using React + Tailwind, Node.js + Express, SQLite, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, and Conference Booking Cancellations causes delays, duplicate entries, weak reporting, and poor tracking in the conference booking domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Conference Booking Management System centralizes Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, and Conference Booking Cancellations in one web application with a frontend dashboard, backend REST API, and SQLite storage.

## Slide 6: Technology Stack

Frontend: React + Tailwind
Backend: Node.js + Express
Database: SQLite
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Node.js + Express API. The API validates requests, applies authentication, stores data in SQLite, and exposes Swagger documentation.

## Slide 8: Modules

- Dashboard
- Conference Booking Customers
- Conference Booking Slots
- Conference Bookings
- Conference Booking Payments
- Conference Booking Cancellations
- Create Booking
- Reschedule Booking
- Process Cancellation
- Reports
- Audit Trail

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, Conference Booking Cancellations. Key fields include Conference Booking Customers with Conference Booking Customer Code, Conference Booking Customer Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Customer Status, Conference Booking Customer Code, Conference Booking Phone Number, Conference Booking Email; Conference Booking Slots with Conference Booking Slot Code, Conference Booking Slot Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Slot Status, Conference Booking Slot Code, Conference Booking Slot Date, Conference Booking Capacity; Conference Bookings with Conference Booking Booking Code, Conference Booking Booking Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Booking Status, Conference Booking Booking Number, Conference Booking Booking Date, Conference Booking Booking Status; Conference Booking Payments with Conference Booking Payment Code, Conference Booking Payment Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Payment Status, Conference Booking Payment Number, Conference Booking Amount, Conference Booking Payment Status; Conference Booking Cancellations with Conference Booking Cancellation Code, Conference Booking Cancellation Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Cancellation Status, Conference Booking Cancellation Number, Conference Booking Cancellation Reason, Conference Booking Refund Amount.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Create Booking: Create Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Reschedule Booking: Reschedule Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Process Cancellation: Process Cancellation for conference booking with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Conference Booking Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
