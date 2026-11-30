
// EcoLoop AI - Local Storage Manager

const EcoStorage = {
    // Save data in browser
    save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("Storage error:", error);
            return false;
        }
    },

    // Read saved data
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error("Read error:", error);
            return defaultValue;
        }
    },

    // Remove saved data
    remove(key) {
        localStorage.removeItem(key);
    },

    // Clear EcoLoop application data
    clearAll() {
        [
            "eco_devices",
            "eco_transactions",
            "eco_rewards",
            "eco_user"
        ].forEach(key => localStorage.removeItem(key));
    },

    // Initialize demo data only once
    initialize() {
        if (!localStorage.getItem("eco_devices")) {
            this.save("eco_devices", window.ecoLoopData.devices);
        }

        if (!localStorage.getItem("eco_transactions")) {
            this.save("eco_transactions", window.ecoLoopData.transactions);
        }

        if (!localStorage.getItem("eco_rewards")) {
            this.save("eco_rewards", {
                points: 150,
                history: []
            });
        }
    },

    // Get all registered devices
    getDevices() {
        return this.get("eco_devices", []);
    },

    // Save device
    addDevice(device) {
        const devices = this.getDevices();
        devices.push(device);
        return this.save("eco_devices", devices);
    },

    // Get all transactions
    getTransactions() {
        return this.get("eco_transactions", []);
    },

    // Save transaction
    addTransaction(transaction) {
        const transactions = this.getTransactions();
        transactions.push(transaction);
        return this.save("eco_transactions", transactions);
    }
};

// Make storage available to other files
window.EcoStorage = EcoStorage;
