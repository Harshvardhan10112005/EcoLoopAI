
// EcoLoop AI - Calculation Utilities

const EcoCalculations = {

    // Calculate total registered devices
    totalDevices() {
        return EcoStorage.getDevices().length;
    },

    // Calculate total transactions
    totalTransactions() {
        return EcoStorage.getTransactions().length;
    },

    // Calculate completed transaction revenue
    totalRevenue() {
        const transactions = EcoStorage.getTransactions();

        return transactions
            .filter(transaction => transaction.status === "Completed")
            .reduce((total, transaction) => total + Number(transaction.amount || 0), 0);
    },

    // Calculate pending pickups
    pendingPickups() {
        return EcoStorage.getDevices()
            .filter(device => device.status === "Pending Pickup").length;
    },

    // Calculate estimated environmental impact
    environmentalImpact() {
        const devices = EcoStorage.getDevices();

        // Demo assumption: 1 registered device represents 2 kg of e-waste.
        const estimatedWeight = devices.length * 2;

        // Demo assumption: 1 kg responsibly processed avoids 1 kg of landfill waste.
        return {
            estimatedWeight: estimatedWeight,
            estimatedLandfillAvoided: estimatedWeight
        };
    },

    // Calculate recycler rating
    averageRecyclerRating() {
        const recyclers = window.ecoLoopData.recyclers;

        if (recyclers.length === 0) return 0;

        const total = recyclers.reduce(
            (sum, recycler) => sum + recycler.rating, 0
        );

        return (total / recyclers.length).toFixed(1);
    },

    // Calculate total rewards
    totalRewards() {
        const rewards = EcoStorage.get("eco_rewards", { points: 0 });
        return rewards.points || 0;
    }
};

window.EcoCalculations = EcoCalculations;
