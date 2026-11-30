
// EcoLoop AI - Demo Data

const ecoLoopData = {
    recyclers: [
        {
            id: "REC001",
            name: "Green Earth Recyclers",
            category: "E-Waste Recycling",
            location: "Mathura, Uttar Pradesh",
            rating: 4.8,
            price: "₹250 - ₹1,000",
            status: "Available",
            description: "Specialized in electronic waste collection and responsible recycling.",
            services: ["Smartphones", "Laptops", "Batteries"]
        },
        {
            id: "REC002",
            name: "EcoTech Solutions",
            category: "Refurbishment Partner",
            location: "Agra, Uttar Pradesh",
            rating: 4.6,
            price: "₹300 - ₹1,500",
            status: "Available",
            description: "Repairs and refurbishes usable electronic devices.",
            services: ["Laptops", "Smartphones", "Tablets"]
        },
        {
            id: "REC003",
            name: "Recycle Hub",
            category: "E-Waste Collection",
            location: "Delhi, India",
            rating: 4.7,
            price: "₹150 - ₹800",
            status: "Available",
            description: "Collects electronic waste and connects it with recovery facilities.",
            services: ["Chargers", "Batteries", "Electronics"]
        },
        {
            id: "REC004",
            name: "Smart Recovery Centre",
            category: "Material Recovery",
            location: "Noida, Uttar Pradesh",
            rating: 4.5,
            price: "₹200 - ₹1,200",
            status: "Available",
            description: "Focuses on recovering reusable components and materials.",
            services: ["Circuit Boards", "Laptops", "Batteries"]
        }
    ],

    devices: [
        {
            id: "ECO1001",
            name: "Used Smartphone",
            category: "Smartphone",
            condition: "Working",
            estimatedValue: 2500,
            status: "Listed",
            recyclerId: "REC002"
        },
        {
            id: "ECO1002",
            name: "Damaged Laptop",
            category: "Laptop",
            condition: "Damaged",
            estimatedValue: 1800,
            status: "Pending Pickup",
            recyclerId: "REC001"
        },
        {
            id: "ECO1003",
            name: "Old Battery",
            category: "Battery",
            condition: "Non-working",
            estimatedValue: 300,
            status: "Collected",
            recyclerId: "REC003"
        }
    ],

    transactions: [
        {
            id: "TXN5001",
            deviceId: "ECO1001",
            recyclerId: "REC002",
            amount: 2500,
            status: "Completed",
            date: "2026-11-25"
        },
        {
            id: "TXN5002",
            deviceId: "ECO1002",
            recyclerId: "REC001",
            amount: 1800,
            status: "Pending",
            date: "2026-11-27"
        }
    ],

    categories: [
        "Smartphone",
        "Laptop",
        "Battery",
        "Charger",
        "Tablet",
        "Other"
    ]
};

// Make demo data available to other JavaScript files
window.ecoLoopData = ecoLoopData;
