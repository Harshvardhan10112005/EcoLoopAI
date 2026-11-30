
// EcoLoop AI - Device Tracking System

function trackDevice() {
    const trackingInput = document.getElementById("trackingInput");
    const trackingResult = document.getElementById("trackingResult");

    const trackingId = trackingInput.value.trim();

    if (!trackingId) {
        EcoHelpers.notify("Please enter a Tracking ID.", "error");
        return;
    }

    const devices = EcoStorage.getDevices();

    const device = devices.find(
        item => item.id.toLowerCase() === trackingId.toLowerCase()
    );

    if (!device) {
        trackingResult.innerHTML = `
            <div class="tracking-card">
                <h3>Device Not Found</h3>
                <p>Please check your Tracking ID.</p>
            </div>
        `;
        return;
    }

    const transactions = EcoStorage.getTransactions();

    const transaction = transactions.find(
        item => item.deviceId === device.id
    );

    const statuses = [
        "Listed",
        "Pending Pickup",
        "Collected",
        "Processing",
        "Completed"
    ];

    const currentIndex = statuses.indexOf(device.status);

    trackingResult.innerHTML = `
        <div class="tracking-card">

            <h2>Device Tracking Details</h2>

            <p><strong>Tracking ID:</strong>
                ${EcoHelpers.escapeHTML(device.id)}
            </p>

            <p><strong>Device:</strong>
                ${EcoHelpers.escapeHTML(device.name)}
            </p>

            <p><strong>Condition:</strong>
                ${EcoHelpers.escapeHTML(device.condition)}
            </p>

            <p><strong>Estimated Value:</strong>
                ${EcoHelpers.formatCurrency(device.estimatedValue)}
            </p>

            <p><strong>Current Status:</strong>
                ${EcoHelpers.escapeHTML(device.status)}
            </p>

            <h3>Tracking Timeline</h3>

            <div class="tracking-timeline">
                ${statuses.map((status, index) => `
                    <div class="timeline-item ${
                        index <= currentIndex ? "completed" : ""
                    }">
                        <span class="timeline-dot"></span>
                        <span>${status}</span>
                    </div>
                `).join("")}
            </div>

            ${
                transaction
                ? `<p><strong>Transaction ID:</strong>
                    ${EcoHelpers.escapeHTML(transaction.id)}</p>`
                : `<p>No recycler transaction created yet.</p>`
            }

        </div>
    `;
}

window.trackDevice = trackDevice;
