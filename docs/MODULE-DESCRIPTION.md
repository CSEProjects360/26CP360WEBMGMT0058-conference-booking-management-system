# Module Description

Conference Booking Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, and Conference Booking Cancellations statistics, insight panels, and domain workflow status.
- Conference Booking Customers: Manages conference booking customers with conference booking customer code, conference booking customer name, conference booking category, booking & reservation management owner, conference booking customer status, conference booking customer code, conference booking phone number, conference booking email.
- Conference Booking Slots: Manages conference booking slots with conference booking slot code, conference booking slot name, conference booking category, booking & reservation management owner, conference booking slot status, conference booking slot code, conference booking slot date, conference booking capacity.
- Conference Bookings: Manages conference bookings with conference booking booking code, conference booking booking name, conference booking category, booking & reservation management owner, conference booking booking status, conference booking booking number, conference booking booking date, conference booking booking status.
- Conference Booking Payments: Manages conference booking payments with conference booking payment code, conference booking payment name, conference booking category, booking & reservation management owner, conference booking payment status, conference booking payment number, conference booking amount, conference booking payment status.
- Conference Booking Cancellations: Manages conference booking cancellations with conference booking cancellation code, conference booking cancellation name, conference booking category, booking & reservation management owner, conference booking cancellation status, conference booking cancellation number, conference booking cancellation reason, conference booking refund amount.
- Create Booking: Supports workflow steps such as Select Customer, Choose Slot, Capture Payment, Confirm Booking.
- Reschedule Booking: Supports workflow steps such as Open Booking, Check New Slot, Update Schedule, Notify Customer.
- Process Cancellation: Supports workflow steps such as Verify Booking, Capture Reason, Calculate Refund, Close Booking.
- Reports: Provides summary views for Conference Booking Customers, Conference Booking Slots, Conference Bookings, Conference Booking Payments, and Conference Booking Cancellations and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Bookings
- Available Slots
- Pending Payments
- Cancellations

## Unique Domain Features

- Create Booking: Create Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Reschedule Booking: Reschedule Booking for conference booking with clear steps, ownership, and audit-ready status updates.
- Process Cancellation: Process Cancellation for conference booking with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Create Booking, Reschedule Booking, Process Cancellation
