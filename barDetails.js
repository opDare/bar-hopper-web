const urlParams = new URLSearchParams(window.location.search);
const barId = parseInt(urlParams.get('id'));

const bar = BARS.find(b => b.id === barId);

if (bar) {
    document.getElementById('detailsContent').innerHTML = /** html */`
                <a href="index.html" class="back-btn">← Back to all bars</a>
                <img src="${bar.imgUrl}" alt="${bar.name}" class="details-img">
                
                <div class="details-header">
                    <div>
                        <h1 style="margin: 0 0 8px 0;">${bar.name}</h1>
                        <p style="margin: 0; color: var(--muted); font-size: 18px;">${bar.theme} · ${bar.district}</p>
                    </div>
                </div>

                <p style="font-size: 16px; line-height: 1.6; color: #444;">${bar.desc}</p>

                <div class="info-grid" style="margin-top: 30px;">
                    <div class="info-item">
                        <div class="info-label">Average Spend</div>
                        <div class="info-value">HKD $${bar.avgSpend}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Minimum Charge</div>
                        <div class="info-value">HKD $${bar.minimumCharge}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Opening Hours</div>
                        <div class="info-value">${bar.openingHours}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Address</div>
                        <div class="info-value">${bar.address}</div>
                        <a href="${bar.mapLink}" target="_blank" class="map-btn">View on Google Maps</a>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Phone</div>
                        <div class="info-value">${bar.phone || "Not available"}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Website / Social</div>
                        <div class="info-value">
                            ${bar.url ? `<a href="${bar.url}" target="_blank">${bar.url}</a>` : "Not available"}
                        </div>
                    </div>
                </div>
            `;
} else {
    document.getElementById('detailsContent').innerHTML = `<h2>Bar not found</h2><a href="index.html">Go back</a>`;
}