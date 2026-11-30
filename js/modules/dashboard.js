
// ============================================
// EcoLoop AI - Dashboard Module
// ============================================

function renderDashboard() {
    const devices = window.EcoStorage.getDevices() || [];
    const transactions = window.EcoStorage.getTransactions() || [];

    const totalDevices = window.EcoCalculations.totalDevices();
    const totalTransactions = window.EcoCalculations.totalTransactions();
    const totalRevenue = window.EcoCalculations.totalRevenue();
    const pendingPickups = window.EcoCalculations.pendingPickups();

    // Update dashboard statistics
    const deviceElement = document.getElementById("totalDevices");
    const transactionElement = document.getElementById("totalTransactions");
    const revenueElement = document.getElementById("totalRevenue");
    const pickupElement = document.getElementById("pendingPickups");

    if (deviceElement) {
        deviceElement.textContent = totalDevices;
    }

    if (transactionElement) {
        transactionElement.textContent = totalTransactions;
    }

    if (revenueElement) {
        revenueElement.textContent =
            window.EcoHelpers.formatCurrency(totalRevenue);
    }

    if (pickupElement) {
        pickupElement.textContent = pendingPickups;
    }

    // Optional environmental impact display
    const impactElement = document.getElementById("environmentalImpact");

    if (impactElement) {
        const impact = window.EcoCalculations.environmentalImpact();
        impactElement.textContent = `${impact} kg`;
    }

    console.log("EcoLoop AI dashboard updated.", {
        devices: devices.length,
        transactions: transactions.length
    });
}

// Make function available to other modules
window.renderDashboard = renderDashboard;
