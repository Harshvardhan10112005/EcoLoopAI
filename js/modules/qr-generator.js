
// ============================================
// EcoLoop AI - QR Code Generator
// ============================================

const EcoQR = {

    // Load QR Code library
    loadLibrary() {
        return new Promise((resolve, reject) => {

            if (window.QRCode) {
                resolve();
                return;
            }

            const script = document.createElement("script");

            script.src =
                "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";

            script.onload = resolve;

            script.onerror = () => {
                reject(new Error("QR library could not load."));
            };

            document.head.appendChild(script);
        });
    },

    // Generate QR code
    async generate(trackingId, containerId) {

        const container = document.getElementById(containerId);

        if (!container) return;

        container.innerHTML = "<p>Generating QR code...</p>";

        try {
            await this.loadLibrary();

            const trackingURL = new URL(window.location.href);

            trackingURL.searchParams.set("track", trackingId);
            trackingURL.hash = "tracking";

            container.innerHTML = "";

            new QRCode(container, {
                text: trackingURL.href,
                width: 200,
                height: 200,
                colorDark: "#087b4c",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });

            const downloadButton = document.createElement("button");

            downloadButton.textContent = "Download QR Code";

            downloadButton.onclick = () => {
                const canvas = container.querySelector("canvas");
                const image = container.querySelector("img");

                let imageURL;

                if (canvas) {
                    imageURL = canvas.toDataURL("image/png");
                } else if (image) {
                    imageURL = image.src;
                } else {
                    return;
                }

                const link = document.createElement("a");

                link.href = imageURL;
                link.download = `${trackingId}-QR.png`;
                link.click();
            };

            container.appendChild(downloadButton);

        } catch (error) {
            console.error("QR generation error:", error);
            container.textContent =
                "QR generation failed. Check your internet connection.";
        }
    }
};

// Generate QR from anywhere in the application
window.generateDeviceQR = function (trackingId, containerId) {
    EcoQR.generate(trackingId, containerId);
};

// Handle QR scan URL when app opens
window.handleQRTrackingLink = function () {

    const params = new URLSearchParams(window.location.search);
    const trackingId = params.get("track");

    if (!trackingId) return;

    const input = document.getElementById("trackingInput");

    if (input) {
        input.value = trackingId;
    }

    if (typeof window.showSection === "function") {
        window.showSection("tracking");
    }

    if (typeof window.trackDevice === "function") {
        window.trackDevice();
    }
};
