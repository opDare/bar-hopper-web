/* Bar Hopper — details page: one bar, facts only */

const mount = document.getElementById("detailContent");

const barId = Number(new URLSearchParams(window.location.search).get("id"));
const bar = BARS.find((b) => b.id === barId);

const money = (n) => "HKD " + Number(n).toLocaleString("en-US");

/** Small helper so empty facts render as a dash instead of "undefined". */
const orDash = (value) => (value && String(value).trim() ? value : "—");

function websiteHTML(bar) {
    if (!bar.url) return "—";

    let label = bar.url;
    try {
        label = new URL(bar.url).hostname.replace(/^www\./, "");
    } catch (_) {
        /* keep the raw string */
    }

    return `<a href="${bar.url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

function renderBar(b) {
    document.title = `${b.name} · Bar Hopper`;

    const mapImg = b.mapImg || "medias/map-placeholder.webp";

    mount.innerHTML = `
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
            <img src="${mapImg}" alt="Map pin for ${b.name}" loading="lazy" decoding="async">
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
    document.title = "Bar not found · Bar Hopper";
    mount.innerHTML = `
    <div class="not-found">
        <h1>Bar not found</h1>
        <p>That link doesn’t match a bar in our list.</p>
        <a class="btn" href="./index.html">Back to all bars</a>
    </div>`;
} else {
    renderBar(bar);
}
