
// EcoLoop AI - Recycler Marketplace

function renderMarketplace() {
    const recyclerList = document.getElementById("recyclerList");

    if (!recyclerList) return;

    const recyclers = window.ecoLoopData.recyclers;

    recyclerList.innerHTML = recyclers.map(recycler => `
        <div class="recycler-card">
            <div class="recycler-icon">♻️</div>

            <h3>${EcoHelpers.escapeHTML(recycler.name)}</h3>

            <p class="recycler-category">
                ${EcoHelpers.escapeHTML(recycler.category)}
            </p>

            <p>📍 ${EcoHelpers.escapeHTML(recycler.location)}</p>

            <p>⭐ ${recycler.rating}/5 (Demo rating)</p>

            <p><strong>Indicative range:</strong> 
                ${EcoHelpers.escapeHTML(recycler.price)}
            </p>

            <div class="service-tags">
                ${recycler.services.map(service =>
                    `<span>${EcoHelpers.escapeHTML(service)}</span>`
                ).join("")}
            </div>

            <button onclick="requestPickup('${recycler.id}')">
                Request Pickup →
            </button>
        </div>
    `).join("");
}


// Request pickup from recycler
function requestPickup(recyclerId) {

    const recycler = window.ecoLoopData.recyclers.find(
        item => item.id === recyclerId
    );

    if (!recycler) {
        EcoHelpers.notify("Recycler not found.", "error");
        return;
    }

    const devices = EcoStorage.getDevices();

    const availableDevice = devices.find(
        device => !device.recyclerId &&
        ["Listed", "Pending Pickup"].includes(device.status)
    );

    if (!availableDevice) {
        EcoHelpers.notify(
            "Please register a device in the scanner first.",
            "error"
        );
        return;
    }

    const transaction = {
        id: EcoHelpers.generateTransactionID(),
        deviceId: availableDevice.id,
        recyclerId: recycler.id,
        amount: Number(availableDevice.estimatedValue),
        commission: Number(availableDevice.estimatedValue) * 0.05,
        status: "Pending",
        date: new Date().toISOString()
    };

    const saved = EcoStorage.addTransaction(transaction);

    if (!saved) {
        EcoHelpers.notify("Transaction could not be saved.", "error");
        return;
    }

    availableDevice.recyclerId = recycler.id;
    availableDevice.status = "Pending Pickup";

    const updated = EcoStorage.save("eco_devices", devices);

    if (!updated) {
        EcoHelpers.notify("Device update failed.", "error");
        return;
    }

    EcoHelpers.notify(
        "Pickup request created with " + recycler.name
    );

    renderMarketplace();

    if (typeof renderDashboard === "function") {
        renderDashboard();
    }

    if (typeof renderAdmin === "function") {
        renderAdmin();
    }
}

window.renderMarketplace = renderMarketplace;
window.requestPickup = requestPickup;
