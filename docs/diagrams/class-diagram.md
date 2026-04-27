# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class ConferenceBookingCustomer {
    +customerCode
    +name
    +category
    +ownerName
    +status
    +customerCode
  }
  class ConferenceBookingSlot {
    +slotCode
    +name
    +category
    +ownerName
    +status
    +slotCode
  }
  class ConferenceBookingBooking {
    +bookingCode
    +name
    +category
    +ownerName
    +status
    +bookingNo
  }
  class ConferenceBookingPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class ConferenceBookingCancellation {
    +cancellationCode
    +name
    +category
    +ownerName
    +status
    +cancellationNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  ConferenceBookingCustomer --> ConferenceBookingSlot
  ConferenceBookingCustomer --> ConferenceBookingBooking
  ConferenceBookingCustomer --> ConferenceBookingPayment
  ConferenceBookingCustomer --> ConferenceBookingCancellation
  User --> AuditLog
```
