
// EcoLoop AI - Helper Functions

const EcoHelpers = {

    // Format Indian currency
    formatCurrency(amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);
    },

    // Generate unique device tracking ID
    generateTrackingID() {
        return "ECO" + Date.now().toString().slice(-8);
    },

    // Generate transaction ID
    generateTransactionID() {
        return "TXN" + Date.now().toString().slice(-8);
    },

    // Display notification
    notify(message, type = "success") {
        let notification = document.getElementById("ecoNotification");

        if (!notification) {
            notification = document.createElement("div");
            notification.id = "ecoNotification";
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.className = `eco-notification ${type}`;

        clearTimeout(this.notificationTimer);

        this.notificationTimer = setTimeout(() => {
            notification.className = "";
        }, 3000);
    },

    // Format date
    formatDate(date) {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    },

    // Escape text before displaying user-provided content
    escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }
};

window.EcoHelpers = EcoHelpers;
