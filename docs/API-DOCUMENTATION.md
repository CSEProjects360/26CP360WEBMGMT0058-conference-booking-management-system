# API Documentation

The backend exposes REST APIs for Conference Booking Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/ConferenceBookingCustomer` | List Conference Booking Customers |
| POST | `/api/domain/ConferenceBookingCustomer` | Create Conference Booking Customers entry |
| GET | `/api/domain/ConferenceBookingSlot` | List Conference Booking Slots |
| POST | `/api/domain/ConferenceBookingSlot` | Create Conference Booking Slots entry |
| GET | `/api/domain/ConferenceBookingBooking` | List Conference Bookings |
| POST | `/api/domain/ConferenceBookingBooking` | Create Conference Bookings entry |
| GET | `/api/domain/ConferenceBookingPayment` | List Conference Booking Payments |
| POST | `/api/domain/ConferenceBookingPayment` | Create Conference Booking Payments entry |
| GET | `/api/domain/ConferenceBookingCancellation` | List Conference Booking Cancellations |
| POST | `/api/domain/ConferenceBookingCancellation` | Create Conference Booking Cancellations entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
