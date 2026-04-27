# Synopsis

## Project Title

Conference Booking Management System

## Project Category

Management

## Synopsis

Conference Booking Management System is a web-based management system designed to help users manage Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, and Conference Booking Cancellations through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the conference booking domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Create Booking: Create Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Reschedule Booking: Reschedule Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Process Cancellation: Process Cancellation for conference booking with clear steps, ownership, and audit-ready status updates.

## Main Modules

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

## Technology Stack

- Frontend: React + Tailwind
- Backend: Node.js + Express
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Conference Booking Customers: Conference Booking Customer Code, Conference Booking Customer Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Customer Status, Conference Booking Customer Code, Conference Booking Phone Number, Conference Booking Email
- Conference Booking Slots: Conference Booking Slot Code, Conference Booking Slot Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Slot Status, Conference Booking Slot Code, Conference Booking Slot Date, Conference Booking Capacity
- Conference Bookings: Conference Booking Booking Code, Conference Booking Booking Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Booking Status, Conference Booking Booking Number, Conference Booking Booking Date, Conference Booking Booking Status
- Conference Booking Payments: Conference Booking Payment Code, Conference Booking Payment Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Payment Status, Conference Booking Payment Number, Conference Booking Amount, Conference Booking Payment Status
- Conference Booking Cancellations: Conference Booking Cancellation Code, Conference Booking Cancellation Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Cancellation Status, Conference Booking Cancellation Number, Conference Booking Cancellation Reason, Conference Booking Refund Amount

## Domain Workflows

- Create Booking: Select Customer -> Choose Slot -> Capture Payment -> Confirm Booking
- Reschedule Booking: Open Booking -> Check New Slot -> Update Schedule -> Notify Customer
- Process Cancellation: Verify Booking -> Capture Reason -> Calculate Refund -> Close Booking

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
