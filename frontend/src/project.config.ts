export const projectConfig: any = {
  "projectName": "conference-booking-management-system",
  "displayName": "Conference Booking",
  "shortDescription": "Conference Booking for booking & reservation workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready conference booking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Booking Admin",
    "Front Desk",
    "Customer Support",
    "Manager"
  ],
  "useCases": [
    "Manage conference booking customers for Conference Booking",
    "Track conference booking slots and operational ownership",
    "Run create booking workflow",
    "Generate conference booking reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "CalendarDays",
    "heroTitle": "Conference Booking Workspace",
    "heroSubtitle": "Conference Booking workspace for conference booking customers, conference booking slots, conference bookings, conference booking payments, guided workflows, reports, and audit history.",
    "vectorTitle": "Conference Booking vector dashboard",
    "vectorMotifs": [
      "Conference Booking Customers",
      "Conference Booking Slots",
      "Conference Bookings",
      "Conference Booking Payments",
      "Conference Booking Cancellations"
    ],
    "badge": "Booking Major Project",
    "vectorStyle": "booking-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Reservation Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "CalendarDays",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Conference Booking Customers",
          "icon": "Users",
          "route": "/conference-booking-customers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Conference Booking Slots",
          "icon": "Clock",
          "route": "/conference-booking-slots",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Conference Bookings",
          "icon": "CalendarCheck",
          "route": "/conference-booking-bookings",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Conference Booking Payments",
          "icon": "CreditCard",
          "route": "/conference-booking-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Conference Booking Cancellations",
          "icon": "CalendarX",
          "route": "/conference-booking-cancellations",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Create Booking",
          "icon": "CalendarCheck",
          "route": "/conference-booking-workflows/create-booking",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Reschedule Booking",
          "icon": "CalendarCheck",
          "route": "/conference-booking-workflows/reschedule-booking",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Process Cancellation",
          "icon": "CalendarCheck",
          "route": "/conference-booking-workflows/process-cancellation",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ClipboardClock",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "ConferenceBookingCustomer",
      "plural": "Conference Booking Customers",
      "route": "/conference-booking-customers",
      "icon": "Users",
      "fields": [
        {
          "name": "customerCode",
          "label": "Conference Booking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Conference Booking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Conference Booking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "email",
          "label": "Conference Booking Email",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Conference Booking Customers",
        "createAction": "Add Conference Booking Customer",
        "intro": "Conference Booking uses conference booking customers to handle conference booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search conference booking customers by code, name, category, owner, or status...",
        "emptyState": "No conference booking customers have been added yet.",
        "successMessage": "Conference Booking Customer saved successfully.",
        "validationMessage": "Please enter valid conference booking customers details."
      },
      "seed": [
        {
          "customerCode": "CBC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Conference Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "email": "aarav.sharma@example.edu",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "customerCode": "CBC-2026-0002",
          "name": "Diya Patel",
          "category": "Conference Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "email": "diya.patel@example.edu",
          "title": "Conference Booking Cab Reservation"
        },
        {
          "customerCode": "CBC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Conference Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "email": "rohan.mehta@example.edu",
          "title": "Conference Booking Equipment Booking"
        },
        {
          "customerCode": "CBC-2026-0004",
          "name": "Ananya Rao",
          "category": "Conference Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "email": "ananya.rao@example.edu",
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "customerCode": "CBC-2026-0005",
          "name": "Kabir Singh",
          "category": "Conference Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "email": "kabir.singh@example.edu",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "customerCode": "CBC-2026-0006",
          "name": "Isha Nair",
          "category": "Conference Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "email": "isha.nair@example.edu",
          "title": "Conference Booking Cab Reservation"
        },
        {
          "customerCode": "CBC-2026-0007",
          "name": "Arjun Verma",
          "category": "Conference Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "phone": "+91 9800082746",
          "email": "arjun.verma@example.edu",
          "title": "Conference Booking Equipment Booking"
        },
        {
          "customerCode": "CBC-2026-0008",
          "name": "Meera Iyer",
          "category": "Conference Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "phone": "+91 9800096537",
          "email": "meera.iyer@example.edu",
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "customerCode": "CBC-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Conference Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "phone": "+91 9800110328",
          "email": "vivaan.joshi@example.edu",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "customerCode": "CBC-2026-0010",
          "name": "Sara Khan",
          "category": "Conference Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "phone": "+91 9800124119",
          "email": "sara.khan@example.edu",
          "title": "Conference Booking Cab Reservation"
        }
      ]
    },
    {
      "name": "ConferenceBookingSlot",
      "plural": "Conference Booking Slots",
      "route": "/conference-booking-slots",
      "icon": "Clock",
      "fields": [
        {
          "name": "slotCode",
          "label": "Conference Booking Slot Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Slot Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Slot Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "slotCode",
          "label": "Conference Booking Slot Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "slotDate",
          "label": "Conference Booking Slot Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "capacity",
          "label": "Conference Booking Capacity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Conference Booking Slots",
        "createAction": "Manage Conference Booking Slot",
        "intro": "Conference Booking uses conference booking slots to handle conference booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search conference booking slots by code, name, category, owner, or status...",
        "emptyState": "No conference booking slots have been added yet.",
        "successMessage": "Conference Booking Slot saved successfully.",
        "validationMessage": "Please enter valid conference booking slots details."
      },
      "seed": [
        {
          "slotCode": "CBS-2026-0001",
          "name": "Aarav Sharma",
          "category": "Conference Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "slotDate": "2026-05-01",
          "capacity": "Pune",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "slotCode": "CBS-2026-0002",
          "name": "Diya Patel",
          "category": "Conference Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "slotDate": "2026-05-02",
          "capacity": "Mumbai",
          "title": "Conference Booking Cab Reservation"
        },
        {
          "slotCode": "CBS-2026-0003",
          "name": "Rohan Mehta",
          "category": "Conference Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "slotDate": "2026-05-03",
          "capacity": "Bengaluru",
          "title": "Conference Booking Equipment Booking"
        },
        {
          "slotCode": "CBS-2026-0004",
          "name": "Ananya Rao",
          "category": "Conference Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "slotDate": "2026-05-04",
          "capacity": "Hyderabad",
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "slotCode": "CBS-2026-0005",
          "name": "Kabir Singh",
          "category": "Conference Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "slotDate": "2026-05-05",
          "capacity": "Ahmedabad",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "slotCode": "CBS-2026-0006",
          "name": "Isha Nair",
          "category": "Conference Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "slotDate": "2026-05-06",
          "capacity": "Jaipur",
          "title": "Conference Booking Cab Reservation"
        }
      ]
    },
    {
      "name": "ConferenceBookingBooking",
      "plural": "Conference Bookings",
      "route": "/conference-booking-bookings",
      "icon": "CalendarCheck",
      "fields": [
        {
          "name": "bookingCode",
          "label": "Conference Booking Booking Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Booking Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Booking Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "bookingNo",
          "label": "Conference Booking Booking Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bookingDate",
          "label": "Conference Booking Booking Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bookingStatus",
          "label": "Conference Booking Booking Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Conference Bookings",
        "createAction": "Manage Conference Booking Booking",
        "intro": "Conference Booking uses conference bookings to handle conference booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search conference bookings by code, name, category, owner, or status...",
        "emptyState": "No conference bookings have been added yet.",
        "successMessage": "Conference Booking Booking saved successfully.",
        "validationMessage": "Please enter valid conference bookings details."
      },
      "seed": [
        {
          "bookingCode": "CB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Conference Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "bookingNo": "CB-2026-0001",
          "bookingDate": "2026-05-01",
          "bookingStatus": "Active",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "bookingCode": "CB-2026-0002",
          "name": "Diya Patel",
          "category": "Conference Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "bookingNo": "CB-2026-0002",
          "bookingDate": "2026-05-02",
          "bookingStatus": "Pending Review",
          "title": "Conference Booking Cab Reservation"
        },
        {
          "bookingCode": "CB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Conference Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "bookingNo": "CB-2026-0003",
          "bookingDate": "2026-05-03",
          "bookingStatus": "Approved",
          "title": "Conference Booking Equipment Booking"
        },
        {
          "bookingCode": "CB-2026-0004",
          "name": "Ananya Rao",
          "category": "Conference Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "bookingNo": "CB-2026-0004",
          "bookingDate": "2026-05-04",
          "bookingStatus": "In Progress",
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "bookingCode": "CB-2026-0005",
          "name": "Kabir Singh",
          "category": "Conference Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "bookingNo": "CB-2026-0005",
          "bookingDate": "2026-05-05",
          "bookingStatus": "Closed",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "bookingCode": "CB-2026-0006",
          "name": "Isha Nair",
          "category": "Conference Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "bookingNo": "CB-2026-0006",
          "bookingDate": "2026-05-06",
          "bookingStatus": "Escalated",
          "title": "Conference Booking Cab Reservation"
        }
      ]
    },
    {
      "name": "ConferenceBookingPayment",
      "plural": "Conference Booking Payments",
      "route": "/conference-booking-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Conference Booking Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Conference Booking Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Conference Booking Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Conference Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Conference Booking Payments",
        "createAction": "Manage Conference Booking Payment",
        "intro": "Conference Booking uses conference booking payments to handle conference booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search conference booking payments by code, name, category, owner, or status...",
        "emptyState": "No conference booking payments have been added yet.",
        "successMessage": "Conference Booking Payment saved successfully.",
        "validationMessage": "Please enter valid conference booking payments details."
      },
      "seed": [
        {
          "paymentCode": "CBP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Conference Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "CBP-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "paymentCode": "CBP-2026-0002",
          "name": "Diya Patel",
          "category": "Conference Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "CBP-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Conference Booking Cab Reservation"
        },
        {
          "paymentCode": "CBP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Conference Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "CBP-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Conference Booking Equipment Booking"
        },
        {
          "paymentCode": "CBP-2026-0004",
          "name": "Ananya Rao",
          "category": "Conference Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "CBP-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "paymentCode": "CBP-2026-0005",
          "name": "Kabir Singh",
          "category": "Conference Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "CBP-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "paymentCode": "CBP-2026-0006",
          "name": "Isha Nair",
          "category": "Conference Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "CBP-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Conference Booking Cab Reservation"
        }
      ]
    },
    {
      "name": "ConferenceBookingCancellation",
      "plural": "Conference Booking Cancellations",
      "route": "/conference-booking-cancellations",
      "icon": "CalendarX",
      "fields": [
        {
          "name": "cancellationCode",
          "label": "Conference Booking Cancellation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Cancellation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Cancellation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cancellationNo",
          "label": "Conference Booking Cancellation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Conference Booking Cancellation Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Conference Booking Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Conference Booking Cancellations",
        "createAction": "Manage Conference Booking Cancellation",
        "intro": "Conference Booking uses conference booking cancellations to handle conference booking operations with domain-specific tracking.",
        "searchPlaceholder": "Search conference booking cancellations by code, name, category, owner, or status...",
        "emptyState": "No conference booking cancellations have been added yet.",
        "successMessage": "Conference Booking Cancellation saved successfully.",
        "validationMessage": "Please enter valid conference booking cancellations details."
      },
      "seed": [
        {
          "cancellationCode": "CBC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Conference Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "cancellationNo": "CBC-2026-0001",
          "reason": "Northstar Operations Conference Booking Cancellation 1",
          "refundAmount": 1250,
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "cancellationCode": "CBC-2026-0002",
          "name": "Diya Patel",
          "category": "Conference Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "cancellationNo": "CBC-2026-0002",
          "reason": "Greenfield Services Conference Booking Cancellation 2",
          "refundAmount": 2500,
          "title": "Conference Booking Cab Reservation"
        },
        {
          "cancellationCode": "CBC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Conference Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "cancellationNo": "CBC-2026-0003",
          "reason": "BluePeak Solutions Conference Booking Cancellation 3",
          "refundAmount": 3750,
          "title": "Conference Booking Equipment Booking"
        },
        {
          "cancellationCode": "CBC-2026-0004",
          "name": "Ananya Rao",
          "category": "Conference Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "cancellationNo": "CBC-2026-0004",
          "reason": "MetroCare Group Conference Booking Cancellation 4",
          "refundAmount": 5000,
          "title": "Conference Booking Room Booking Slot"
        },
        {
          "cancellationCode": "CBC-2026-0005",
          "name": "Kabir Singh",
          "category": "Conference Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "cancellationNo": "CBC-2026-0005",
          "reason": "Sunrise Associates Conference Booking Cancellation 5",
          "refundAmount": 6250,
          "title": "Conference Booking Event Ticket Request"
        },
        {
          "cancellationCode": "CBC-2026-0006",
          "name": "Isha Nair",
          "category": "Conference Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "cancellationNo": "CBC-2026-0006",
          "reason": "Vertex Admin Office Conference Booking Cancellation 6",
          "refundAmount": 7500,
          "title": "Conference Booking Cab Reservation"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "CreateBooking",
      "label": "Create Booking",
      "description": "Create Booking for conference booking with clear steps, ownership, and audit-ready status updates.",
      "route": "/conference-booking-workflows/create-booking",
      "steps": [
        "Select Customer",
        "Choose Slot",
        "Capture Payment",
        "Confirm Booking"
      ],
      "actions": [
        "Select Customer",
        "Choose Slot",
        "Capture Payment",
        "Confirm Booking"
      ],
      "serviceMethod": "createBooking",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RescheduleBooking",
      "label": "Reschedule Booking",
      "description": "Reschedule Booking for conference booking with clear steps, ownership, and audit-ready status updates.",
      "route": "/conference-booking-workflows/reschedule-booking",
      "steps": [
        "Open Booking",
        "Check New Slot",
        "Update Schedule",
        "Notify Customer"
      ],
      "actions": [
        "Open Booking",
        "Check New Slot",
        "Update Schedule",
        "Notify Customer"
      ],
      "serviceMethod": "rescheduleBooking",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ProcessCancellation",
      "label": "Process Cancellation",
      "description": "Process Cancellation for conference booking with clear steps, ownership, and audit-ready status updates.",
      "route": "/conference-booking-workflows/process-cancellation",
      "steps": [
        "Verify Booking",
        "Capture Reason",
        "Calculate Refund",
        "Close Booking"
      ],
      "actions": [
        "Verify Booking",
        "Capture Reason",
        "Calculate Refund",
        "Close Booking"
      ],
      "serviceMethod": "processCancellation",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "booking-conference-booking",
    "sidebarTitle": "Conference Booking for booking & reservation workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "conference-booking",
    "displayName": "Conference Booking",
    "domain": "booking",
    "designTemplateId": "booking-process-board",
    "designTemplateName": "Conference Booking Process Board",
    "style": "booking-major-project",
    "styleDescription": "Conference Booking layout with booking-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#be123c",
      "accent": "#0ea5e9",
      "background": "#fff1f2",
      "surface": "#ffffff",
      "muted": "#ffe4e6",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "booking-dashboard",
    "vectorFamily": "booking-conference-booking",
    "illustration": {
      "title": "Conference Booking visual",
      "motifs": [
        "Conference Booking Customers",
        "Conference Booking Slots",
        "Conference Bookings",
        "Conference Booking Payments"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Conference Booking Command Center",
  "dashboardIntro": "Conference Booking shows conference booking customers, conference booking slots, conference bookings, conference booking payments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Conference Booking Workflow Board",
  "tableSearchPlaceholder": "Search conference booking customers, conference booking slots, conference bookings...",
  "emptyState": "No conference booking customers found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "CalendarDays",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-customers",
      "label": "Conference Booking Customers",
      "icon": "Users",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-slots",
      "label": "Conference Booking Slots",
      "icon": "Clock",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-bookings",
      "label": "Conference Bookings",
      "icon": "CalendarCheck",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-payments",
      "label": "Conference Booking Payments",
      "icon": "CreditCard",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-cancellations",
      "label": "Conference Booking Cancellations",
      "icon": "CalendarX",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-workflows/create-booking",
      "label": "Create Booking",
      "icon": "CalendarCheck",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-workflows/reschedule-booking",
      "label": "Reschedule Booking",
      "icon": "CalendarCheck",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/conference-booking-workflows/process-cancellation",
      "label": "Process Cancellation",
      "icon": "CalendarCheck",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ClipboardClock",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Reservation Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:ConferenceBookingCustomer",
      "title": "Total Bookings",
      "helper": "count metric from ConferenceBookingCustomer",
      "sourceEntity": "ConferenceBookingCustomer",
      "metric": "count",
      "value": "20"
    },
    {
      "key": "domain:ConferenceBookingSlot",
      "title": "Available Slots",
      "helper": "pendingCount metric from ConferenceBookingSlot",
      "sourceEntity": "ConferenceBookingSlot",
      "metric": "pendingCount",
      "value": "33"
    },
    {
      "key": "domain:ConferenceBookingBooking",
      "title": "Pending Payments",
      "helper": "sumValue metric from ConferenceBookingBooking",
      "sourceEntity": "ConferenceBookingBooking",
      "metric": "sumValue",
      "value": "22"
    },
    {
      "key": "domain:ConferenceBookingPayment",
      "title": "Cancellations",
      "helper": "todayCount metric from ConferenceBookingPayment",
      "sourceEntity": "ConferenceBookingPayment",
      "metric": "todayCount",
      "value": "41"
    }
  ],
  "domainModules": [
    {
      "title": "Conference Booking Customers",
      "description": "Conference Booking Customers module with Conference Booking Customer Code, Conference Booking Customer Name, Conference Booking Category, Booking & Reservation Management Owner.",
      "metric": "13",
      "tone": "blue"
    },
    {
      "title": "Conference Booking Slots",
      "description": "Conference Booking Slots module with Conference Booking Slot Code, Conference Booking Slot Name, Conference Booking Category, Booking & Reservation Management Owner.",
      "metric": "17",
      "tone": "emerald"
    },
    {
      "title": "Conference Bookings",
      "description": "Conference Bookings module with Conference Booking Booking Code, Conference Booking Booking Name, Conference Booking Category, Booking & Reservation Management Owner.",
      "metric": "38",
      "tone": "amber"
    },
    {
      "title": "Conference Booking Payments",
      "description": "Conference Booking Payments module with Conference Booking Payment Code, Conference Booking Payment Name, Conference Booking Category, Booking & Reservation Management Owner.",
      "metric": "11",
      "tone": "rose"
    },
    {
      "title": "Conference Booking Cancellations",
      "description": "Conference Booking Cancellations module with Conference Booking Cancellation Code, Conference Booking Cancellation Name, Conference Booking Category, Booking & Reservation Management Owner.",
      "metric": "22",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Customer",
    "Choose Slot",
    "Capture Payment",
    "Confirm Booking"
  ],
  "quickActions": [
    "Create Booking",
    "Reschedule Booking",
    "Process Cancellation"
  ],
  "insightPanels": [
    {
      "title": "Create Booking",
      "value": "20",
      "description": "Create Booking for conference booking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Reschedule Booking",
      "value": "15",
      "description": "Reschedule Booking for conference booking with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Process Cancellation",
      "value": "7",
      "description": "Process Cancellation for conference booking with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "customerCode",
      "label": "Conference Booking Customer Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Conference Booking Customer Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Conference Booking Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Booking & Reservation Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Conference Booking Customer Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "customerCode",
      "label": "Conference Booking Customer Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "phone",
      "label": "Conference Booking Phone Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "email",
      "label": "Conference Booking Email",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "ConferenceBookingCustomer",
    "title": "Conference Booking Customers",
    "route": "/conference-booking-customers",
    "createAction": "Add Conference Booking Customer",
    "intro": "Conference Booking uses conference booking customers to handle conference booking operations with domain-specific tracking.",
    "searchPlaceholder": "Search conference booking customers by code, name, category, owner, or status...",
    "emptyState": "No conference booking customers have been added yet.",
    "fields": [
      {
        "name": "customerCode",
        "label": "Conference Booking Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Conference Booking Customer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Conference Booking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Booking & Reservation Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Conference Booking Customer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "customerCode",
        "label": "Conference Booking Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Conference Booking Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "email",
        "label": "Conference Booking Email",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "customerCode",
        "label": "Conference Booking Customer Code"
      },
      {
        "key": "name",
        "label": "Conference Booking Customer Name"
      },
      {
        "key": "category",
        "label": "Conference Booking Category"
      },
      {
        "key": "ownerName",
        "label": "Booking & Reservation Management Owner"
      },
      {
        "key": "status",
        "label": "Conference Booking Customer Status"
      },
      {
        "key": "customerCode",
        "label": "Conference Booking Customer Code"
      },
      {
        "key": "phone",
        "label": "Conference Booking Phone Number"
      },
      {
        "key": "email",
        "label": "Conference Booking Email"
      }
    ]
  },
  "transactionPage": {
    "entityName": "ConferenceBookingSlot",
    "title": "Conference Booking Slots",
    "route": "/conference-booking-slots",
    "createAction": "Manage Conference Booking Slot",
    "intro": "Conference Booking uses conference booking slots to handle conference booking operations with domain-specific tracking.",
    "searchPlaceholder": "Search conference booking slots by code, name, category, owner, or status...",
    "emptyState": "No conference booking slots have been added yet.",
    "fields": [
      {
        "name": "slotCode",
        "label": "Conference Booking Slot Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Conference Booking Slot Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Conference Booking Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Booking & Reservation Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Conference Booking Slot Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "slotCode",
        "label": "Conference Booking Slot Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "slotDate",
        "label": "Conference Booking Slot Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "capacity",
        "label": "Conference Booking Capacity",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "slotCode",
        "label": "Conference Booking Slot Code"
      },
      {
        "key": "name",
        "label": "Conference Booking Slot Name"
      },
      {
        "key": "category",
        "label": "Conference Booking Category"
      },
      {
        "key": "ownerName",
        "label": "Booking & Reservation Management Owner"
      },
      {
        "key": "status",
        "label": "Conference Booking Slot Status"
      },
      {
        "key": "slotCode",
        "label": "Conference Booking Slot Code"
      },
      {
        "key": "slotDate",
        "label": "Conference Booking Slot Date"
      },
      {
        "key": "capacity",
        "label": "Conference Booking Capacity"
      }
    ]
  },
  "entityPages": {
    "ConferenceBookingCustomer": {
      "entityName": "ConferenceBookingCustomer",
      "title": "Conference Booking Customers",
      "route": "/conference-booking-customers",
      "createAction": "Add Conference Booking Customer",
      "intro": "Conference Booking uses conference booking customers to handle conference booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search conference booking customers by code, name, category, owner, or status...",
      "emptyState": "No conference booking customers have been added yet.",
      "fields": [
        {
          "name": "customerCode",
          "label": "Conference Booking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Conference Booking Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Conference Booking Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "email",
          "label": "Conference Booking Email",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "customerCode",
          "label": "Conference Booking Customer Code"
        },
        {
          "key": "name",
          "label": "Conference Booking Customer Name"
        },
        {
          "key": "category",
          "label": "Conference Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Booking & Reservation Management Owner"
        },
        {
          "key": "status",
          "label": "Conference Booking Customer Status"
        },
        {
          "key": "customerCode",
          "label": "Conference Booking Customer Code"
        },
        {
          "key": "phone",
          "label": "Conference Booking Phone Number"
        },
        {
          "key": "email",
          "label": "Conference Booking Email"
        }
      ]
    },
    "ConferenceBookingSlot": {
      "entityName": "ConferenceBookingSlot",
      "title": "Conference Booking Slots",
      "route": "/conference-booking-slots",
      "createAction": "Manage Conference Booking Slot",
      "intro": "Conference Booking uses conference booking slots to handle conference booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search conference booking slots by code, name, category, owner, or status...",
      "emptyState": "No conference booking slots have been added yet.",
      "fields": [
        {
          "name": "slotCode",
          "label": "Conference Booking Slot Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Slot Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Slot Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "slotCode",
          "label": "Conference Booking Slot Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "slotDate",
          "label": "Conference Booking Slot Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "capacity",
          "label": "Conference Booking Capacity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "slotCode",
          "label": "Conference Booking Slot Code"
        },
        {
          "key": "name",
          "label": "Conference Booking Slot Name"
        },
        {
          "key": "category",
          "label": "Conference Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Booking & Reservation Management Owner"
        },
        {
          "key": "status",
          "label": "Conference Booking Slot Status"
        },
        {
          "key": "slotCode",
          "label": "Conference Booking Slot Code"
        },
        {
          "key": "slotDate",
          "label": "Conference Booking Slot Date"
        },
        {
          "key": "capacity",
          "label": "Conference Booking Capacity"
        }
      ]
    },
    "ConferenceBookingBooking": {
      "entityName": "ConferenceBookingBooking",
      "title": "Conference Bookings",
      "route": "/conference-booking-bookings",
      "createAction": "Manage Conference Booking Booking",
      "intro": "Conference Booking uses conference bookings to handle conference booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search conference bookings by code, name, category, owner, or status...",
      "emptyState": "No conference bookings have been added yet.",
      "fields": [
        {
          "name": "bookingCode",
          "label": "Conference Booking Booking Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Booking Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Booking Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "bookingNo",
          "label": "Conference Booking Booking Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bookingDate",
          "label": "Conference Booking Booking Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bookingStatus",
          "label": "Conference Booking Booking Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "bookingCode",
          "label": "Conference Booking Booking Code"
        },
        {
          "key": "name",
          "label": "Conference Booking Booking Name"
        },
        {
          "key": "category",
          "label": "Conference Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Booking & Reservation Management Owner"
        },
        {
          "key": "status",
          "label": "Conference Booking Booking Status"
        },
        {
          "key": "bookingNo",
          "label": "Conference Booking Booking Number"
        },
        {
          "key": "bookingDate",
          "label": "Conference Booking Booking Date"
        },
        {
          "key": "bookingStatus",
          "label": "Conference Booking Booking Status"
        }
      ]
    },
    "ConferenceBookingPayment": {
      "entityName": "ConferenceBookingPayment",
      "title": "Conference Booking Payments",
      "route": "/conference-booking-payments",
      "createAction": "Manage Conference Booking Payment",
      "intro": "Conference Booking uses conference booking payments to handle conference booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search conference booking payments by code, name, category, owner, or status...",
      "emptyState": "No conference booking payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Conference Booking Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Conference Booking Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Conference Booking Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Conference Booking Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "paymentCode",
          "label": "Conference Booking Payment Code"
        },
        {
          "key": "name",
          "label": "Conference Booking Payment Name"
        },
        {
          "key": "category",
          "label": "Conference Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Booking & Reservation Management Owner"
        },
        {
          "key": "status",
          "label": "Conference Booking Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Conference Booking Payment Number"
        },
        {
          "key": "amount",
          "label": "Conference Booking Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Conference Booking Payment Status"
        }
      ]
    },
    "ConferenceBookingCancellation": {
      "entityName": "ConferenceBookingCancellation",
      "title": "Conference Booking Cancellations",
      "route": "/conference-booking-cancellations",
      "createAction": "Manage Conference Booking Cancellation",
      "intro": "Conference Booking uses conference booking cancellations to handle conference booking operations with domain-specific tracking.",
      "searchPlaceholder": "Search conference booking cancellations by code, name, category, owner, or status...",
      "emptyState": "No conference booking cancellations have been added yet.",
      "fields": [
        {
          "name": "cancellationCode",
          "label": "Conference Booking Cancellation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Conference Booking Cancellation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Conference Booking Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Booking & Reservation Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Conference Booking Cancellation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cancellationNo",
          "label": "Conference Booking Cancellation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Conference Booking Cancellation Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Conference Booking Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "cancellationCode",
          "label": "Conference Booking Cancellation Code"
        },
        {
          "key": "name",
          "label": "Conference Booking Cancellation Name"
        },
        {
          "key": "category",
          "label": "Conference Booking Category"
        },
        {
          "key": "ownerName",
          "label": "Booking & Reservation Management Owner"
        },
        {
          "key": "status",
          "label": "Conference Booking Cancellation Status"
        },
        {
          "key": "cancellationNo",
          "label": "Conference Booking Cancellation Number"
        },
        {
          "key": "reason",
          "label": "Conference Booking Cancellation Reason"
        },
        {
          "key": "refundAmount",
          "label": "Conference Booking Refund Amount"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready conference booking generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage conference booking customers for Conference Booking, Track conference booking slots and operational ownership, Run create booking workflow, Generate conference booking reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Conference Booking domain modelling, Booking & Reservation Management CRUD and dashboard design, Conference Booking workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Conference Booking needs a focused system for conference booking customers, conference booking slots, conference bookings, conference booking payments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Conference Booking domain modelling",
      "Booking & Reservation Management CRUD and dashboard design",
      "Conference Booking workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
