
// ============================================
// EcoLoop AI - Device Scanner + QR Generator
// ============================================

// Show selected device image
const deviceImageInput = document.getElementById("deviceImage");

if (deviceImageInput) {
    deviceImageInput.addEventListener("change", function (event) {
        const file = event.target.files[0];
        const preview = document.getElementById("imagePreview");

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            EcoHelpers.notify("Please select a valid image.", "error");
            return;
        }

        if (!preview) return;

        const reader = new FileReader();

        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    });
}


// ============================================
// DEVICE VALUE ESTIMATION
// Demo rules, not actual AI predictions
// ============================================

function estimateDeviceValue(category, condition) {

    const values = {
        Smartphone: {
            Working: 2500,
            Damaged: 1000,
            "Non-working": 400
        },

        Laptop: {
            Working: 6000,
            Damaged: 2500,
            "Non-working": 800
        },

        Battery: {
            Working: 300,
            Damaged: 150,
            "Non-working": 80
        },

        Charger: {
            Working: 150,
            Damaged: 70,
            "Non-working": 30
        },

        Tablet: {
            Working: 2000,
            Damaged: 900,
            "Non-working": 350
        },

        Other: {
            Working: 300,
            Damaged: 150,
            "Non-working": 50
        }
    };

    return values[category]?.[condition] ?? 100;
}


// ============================================
// MAIN DEVICE SCANNER
// ============================================

function classifyDevice() {

    const category = document.getElementById("deviceCategory").value;
    const condition = document.getElementById("deviceCondition").value;
    const result = document.getElementById("scanResult");

    if (!category || !condition) {
        EcoHelpers.notify(
            "Please select device category and condition.",
            "error"
        );
        return;
    }

    if (!result) {
        EcoHelpers.notify("Scanner result section not found.", "error");
        return;
    }

    // Calculate estimated value
    const estimatedValue = estimateDeviceValue(category, condition);

    // Generate unique tracking ID
    const trackingId = EcoHelpers.generateTrackingID();

    // Create device object
    const device = {
        id: trackingId,
        name: category + " - " + condition,
        category: category,
        condition: condition,
        estimatedValue: estimatedValue,
        status: "Listed",
        recyclerId: null,
        createdAt: new Date().toISOString()
    };

    // Save device
    const saved = EcoStorage.addDevice(device);

    if (!saved) {
        EcoHelpers.notify(
            "Could not save device. Please try again.",
            "error"
        );
        return;
    }

    // Display assessment result and QR container
    result.innerHTML = `
        <div class="scan-result-card">

            <h3>Device Assessment Complete! 🎉</h3>

            <p>
                <strong>Category:</strong>
                ${EcoHelpers.escapeHTML(category)}
            </p>

            <p>
                <strong>Condition:</strong>
                ${EcoHelpers.escapeHTML(condition)}
            </p>

            <p>
                <strong>Estimated Recovery Value:</strong>
                ${EcoHelpers.formatCurrency(estimatedValue)}
            </p>

            <p>
                <strong>Tracking ID:</strong>
                ${EcoHelpers.escapeHTML(trackingId)}
            </p>

            <p class="demo-disclaimer">
                Demo estimate only. This is a rule-based estimate,
                not an AI prediction or confirmed recycler quotation.
            </p>

            <div class="qr-section">

                <h3>📱 Your Device QR Code</h3>

                <p>
                    Scan this QR code to track your e-waste device.
                </p>

                <div id="deviceQR">
                    Generating QR Code...
                </div>

            </div>

        </div>
    `;

    // Generate QR Code
    if (typeof window.generateDeviceQR === "function") {

        window.generateDeviceQR(
            trackingId,
            "deviceQR"
        );

    } else {

        document.getElementById("deviceQR").textContent =
            "QR module not loaded. Please refresh the page.";

    }

    // Success notification
    EcoHelpers.notify(
        "Device successfully registered with EcoLoop!"
    );

    // Refresh dashboard
    if (typeof window.renderDashboard === "function") {
        window.renderDashboard();
    }
}


// ============================================
// MAKE FUNCTIONS AVAILABLE GLOBALLY
// ============================================

window.classifyDevice = classifyDevice;
window.estimateDeviceValue = estimateDeviceValue;
