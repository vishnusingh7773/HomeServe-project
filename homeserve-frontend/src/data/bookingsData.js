// ==================================================
// HOMESERVE BOOKING DATA
// ==================================================
//
// Temporary frontend data.
//
// Later:
// React
//   ↓
// Spring Boot API
//   ↓
// MySQL
//
// Booking status:
//
// PENDING
// ACCEPTED
// IN_PROGRESS
// COMPLETED
// REJECTED
// ==================================================

export const bookingsData = [
    {
        id: 1,

        // CUSTOMER
        customerId: 101,
        customerName: "Rahul Sharma",
        customerPhone: "9876543210",

        // PROVIDER
        providerId: 201,
        providerName: "CleanPro Services",

        // SERVICE
        serviceId: 1,
        serviceName: "Home Cleaning",

        // BOOKING
        date: "2026-08-30",
        time: "10:00 AM",
        address: "Jaipur, Rajasthan",
        notes: "Please clean the kitchen and bedrooms.",

        // PAYMENT
        amount: 499,
        paymentStatus: "PAID",

        // BOOKING STATUS
        status: "PENDING",

        createdAt: "2026-08-25",
    },

    {
        id: 2,

        customerId: 102,
        customerName: "Priya Singh",
        customerPhone: "9876543211",

        providerId: 201,
        providerName: "CleanPro Services",

        serviceId: 1,
        serviceName: "Home Cleaning",

        date: "2026-09-01",
        time: "02:00 PM",
        address: "Vaishali Nagar, Jaipur",
        notes: "",

        amount: 499,
        paymentStatus: "PAID",

        status: "PENDING",

        createdAt: "2026-08-25",
    },

    {
        id: 3,

        customerId: 103,
        customerName: "Amit Kumar",
        customerPhone: "9876543212",

        providerId: 202,
        providerName: "CoolCare Experts",

        serviceId: 2,
        serviceName: "AC Repair",

        date: "2026-08-28",
        time: "03:00 PM",
        address: "Malviya Nagar, Jaipur",
        notes: "AC is not cooling properly.",

        amount: 599,
        paymentStatus: "PAID",

        status: "IN_PROGRESS",

        createdAt: "2026-08-24",
    },

    {
        id: 4,

        customerId: 104,
        customerName: "Neha Sharma",
        customerPhone: "9876543213",

        providerId: 203,
        providerName: "QuickFix Plumbing",

        serviceId: 3,
        serviceName: "Plumbing",

        date: "2026-08-20",
        time: "11:00 AM",
        address: "Vaishali Nagar, Jaipur",
        notes: "Kitchen sink leakage.",

        amount: 399,
        paymentStatus: "PAID",

        status: "COMPLETED",

        createdAt: "2026-08-18",
    },
];