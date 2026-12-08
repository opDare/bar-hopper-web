/* Bar Hopper — details page: one bar, facts only */

const mount = document.getElementById("detailContent");

const barId = Number(new URLSearchParams(window.location.search).get("id"));
const bar = BARS.find((b) => b.id === barId);

const money = (n) => "HKD " + Number(n).toLocaleString("en-US");

const orDash = (value) => (value && String(value).trim() ? value : "—");

function websiteHTML(bar) {
    if (!bar.url) return "—";
    let label = bar.url;
    try {
        label = new URL(bar.url).hostname.replace(/^www\./, "");
    } catch (_) { }
    return `<a href="${bar.url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

function mapEmbedURL(b) {
    if (b.lat && b.lng) {
        const query = `${b.lat},${b.lng}`;
        return `https://maps.google.com/maps?q=${query}&z=16&output=embed`;
    }
    const query = encodeURIComponent(b.address || b.name + " Hong Kong");
    return `https://maps.google.com/maps?q=${query}&z=16&output=embed`;
}

function renderBar(b) {
    document.title = `${b.name} · Bar Hopper`;

    mount.innerHTML = /**html */`
    <header class="detail-head">
        <h1>${b.name}</h1>
        <div class="detail-meta">
            <span>${b.theme}</span>
            <span class="dot" aria-hidden="true"></span>
            <span>${b.district}</span>
        </div>
    </header>

    <figure class="detail-hero">
        <img src="${b.img}" alt="${b.name} — interior" width="1200" height="675" decoding="async">
    </figure>

    <div class="detail-body">
        <div>
            <div class="fact-grid">
                <div class="fact">
                    <span class="fact-label">Average spend</span>
                    <span class="fact-value">${money(b.avgSpend)}</span>
                </div>
                <div class="fact">
                    <span class="fact-label">Minimum charge</span>
                    <span class="fact-value">${money(b.minimumCharge)}</span>
                </div>
                <div class="fact">
                    <span class="fact-label">Opening hours</span>
                    <span class="fact-value">${orDash(b.openingHours)}</span>
                </div>
                <div class="fact">
                    <span class="fact-label">Theme</span>
                    <span class="fact-value">${orDash(b.theme)}</span>
                </div>
                <div class="fact fact--wide">
                    <span class="fact-label">Address</span>
                    <span class="fact-value">${orDash(b.address)}</span>
                </div>
                <div class="fact">
                    <span class="fact-label">Phone</span>
                    <span class="fact-value">${orDash(b.phone)}</span>
                </div>
                <div class="fact">
                    <span class="fact-label">Website / social</span>
                    <span class="fact-value">${websiteHTML(b)}</span>
                </div>
            </div>

            ${b.desc ? `<p class="detail-desc">${b.desc}</p>` : ""}
        </div>

        <aside class="map-card">
            <iframe
                src="${mapEmbedURL(b)}"
                width="100%"
                height="260"
                style="border:0; display:block;"
                allowfullscreen
                referrerpolicy="no-referrer-when-downgrade"
                title="Map of ${b.name}">
            </iframe>
            <div class="map-card-body">
                <p>Location</p>
                <a class="btn" href="${b.mapLink}" target="_blank" rel="noopener noreferrer">
                    Open in Google Maps ↗
                </a>
            </div>
        </aside>
    </div>`;
}

if (!bar) {
    // ... (not-found logic unchanged)
} else {
    renderBar(bar);
}