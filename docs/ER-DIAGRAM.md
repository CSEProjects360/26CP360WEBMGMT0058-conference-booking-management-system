# ER Diagram

This ER diagram describes the main database relationships for Conference Booking Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, Conference Booking Cancellations. Key fields include Conference Booking Customers with Conference Booking Customer Code, Conference Booking Customer Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Customer Status, Conference Booking Customer Code, Conference Booking Phone Number, Conference Booking Email; Conference Booking Slots with Conference Booking Slot Code, Conference Booking Slot Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Slot Status, Conference Booking Slot Code, Conference Booking Slot Date, Conference Booking Capacity; Conference Bookings with Conference Booking Booking Code, Conference Booking Booking Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Booking Status, Conference Booking Booking Number, Conference Booking Booking Date, Conference Booking Booking Status; Conference Booking Payments with Conference Booking Payment Code, Conference Booking Payment Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Payment Status, Conference Booking Payment Number, Conference Booking Amount, Conference Booking Payment Status; Conference Booking Cancellations with Conference Booking Cancellation Code, Conference Booking Cancellation Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Cancellation Status, Conference Booking Cancellation Number, Conference Booking Cancellation Reason, Conference Booking Refund Amount.

## Entity Field Summary

- Conference Booking Customers: Conference Booking Customer Code, Conference Booking Customer Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Customer Status, Conference Booking Customer Code, Conference Booking Phone Number, Conference Booking Email
- Conference Booking Slots: Conference Booking Slot Code, Conference Booking Slot Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Slot Status, Conference Booking Slot Code, Conference Booking Slot Date, Conference Booking Capacity
- Conference Bookings: Conference Booking Booking Code, Conference Booking Booking Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Booking Status, Conference Booking Booking Number, Conference Booking Booking Date, Conference Booking Booking Status
- Conference Booking Payments: Conference Booking Payment Code, Conference Booking Payment Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Payment Status, Conference Booking Payment Number, Conference Booking Amount, Conference Booking Payment Status
- Conference Booking Cancellations: Conference Booking Cancellation Code, Conference Booking Cancellation Name, Conference Booking Category, Booking & Reservation Management Owner, Conference Booking Cancellation Status, Conference Booking Cancellation Number, Conference Booking Cancellation Reason, Conference Booking Refund Amount
