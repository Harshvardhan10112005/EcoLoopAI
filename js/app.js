
// ============================================
// EcoLoop AI - Main Application Controller
// ============================================


// 1. NAVIGATION SYSTEM

function showSection(sectionId) {

    const sections = document.querySelectorAll(
        ".page-section, .hero"
    );

    sections.forEach(section => {
        section.style.display = "none";
    });

    const selectedSection = document.getElementById(sectionId);

    if (!selectedSection) {
        console.error("Section not found:", sectionId);
        return;
    }

    selectedSection.style.display = "block";

    // Update section-specific content
    if (sectionId === "dashboard") {
        window.renderDashboard();
    }

    if (sectionId === "marketplace") {
        window.renderMarketplace();
    }

    if (sectionId === "admin") {
        window.renderAdmin();
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.showSection = showSection;


// 2. APPLICATION INITIALIZATION

function initializeEcoLoop() {

    console.log("Initializing EcoLoop AI...");

    // Initialize storage
    if (typeof window.EcoStorage === "undefined") {
        console.error("Storage module not loaded!");
        return;
    }

    // Initialize dashboard
    window.renderDashboard();

    // Initialize marketplace
    window.renderMarketplace();

    // Hide all sections first
    document.querySelectorAll(
        ".page-section, .hero"
    ).forEach(section => {
        section.style.display = "none";
    });

    // Default page
    const initialSection = window.location.hash.replace("#", "");

    const allowedSections = [
        "home",
        "dashboard",
        "scanner",
        "marketplace",
        "tracking",
        "admin"
    ];

    const targetSection = allowedSections.includes(initialSection)
        ? initialSection
        : "home";

    // Show initial section
    showSection(targetSection);

    // Handle QR tracking links
    if (typeof window.handleQRTrackingLink === "function") {
        window.handleQRTrackingLink();
    }

    console.log("EcoLoop AI initialized successfully!");
}


// 3. START APPLICATION

document.addEventListener("DOMContentLoaded", function () {

    initializeEcoLoop();

});


// 4. GLOBAL ERROR HANDLING

window.addEventListener("error", function (event) {

    console.error(
        "EcoLoop AI Error:",
        event.message
    );

});

