function renderAdmin() {
    const container = document.getElementById("adminTransactions");

    if (!container) return;

    const transactions = EcoStorage.getTransactions();
    const devices = EcoStorage.getDevices();

    if (!transactions.length) {
        container.innerHTML = `
            <p class="empty-state">No transactions available yet.</p>
        `;
        return;
    }

    container.innerHTML = `
        <div class="admin-table-wrapper">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Transaction ID</th>
                        <th>Device ID</th>
                        <th>Device</th>
                        <th>Amount</th>
                        <th>Commission</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    ${transactions.map(transaction => {
                        const device = devices.find(
                            item => item.id === transaction.deviceId
                        );

                        const deviceName = device
                            ? EcoHelpers.escapeHTML(device.category)
                            : "Unknown";

                        const status = EcoHelpers.escapeHTML(
                            transaction.status || "Pending"
                        );

                        return `
                            <tr>
                                <td>${EcoHelpers.escapeHTML(transaction.id)}</td>
                                <td>${EcoHelpers.escapeHTML(transaction.deviceId)}</td>
                                <td>${deviceName}</td>
                                <td>${EcoHelpers.formatCurrency(transaction.amount)}</td>
                                <td>${EcoHelpers.formatCurrency(transaction.commission || 0)}</td>
                                <td>
                                    <span class="admin-status">
                                        ${status}
                                    </span>
                                </td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}

window.renderAdmin = renderAdmin;