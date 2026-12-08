/* Bar Hopper — home page logic: search + card rendering */

const els = {
    input: document.getElementById("searchInput"),
    clear: document.getElementById("clearSearch"),
    cards: document.getElementById("restaurantCards"),
    empty: document.getElementById("emptyState"),
    emptyQuery: document.getElementById("emptyQuery"),
    count: document.getElementById("resultCount"),
    reset: document.getElementById("resetSearch"),
    chips: document.getElementById("chips"),
    form: document.getElementById("searchForm")
};

const money = (n) => "HKD " + Number(n).toLocaleString("en-US");

/** Everything a visitor might type in, lower-cased once per bar. */
const SEARCH_INDEX = BARS.map((b) => ({
    bar: b,
    text: [b.name, b.theme, b.district, b.address, b.openingHours]
        .join(" ")
        .toLowerCase()
}));

function cardHTML(b) {
    return `
    <article class="card">
        <a class="card-link" href="./barDetails.html?id=${b.id}">
            <div class="card-media">
                <img class="card-img" src="${b.img}" alt="${b.name} — interior" loading="lazy" decoding="async">
                <span class="price-badge">Avg. ${money(b.avgSpend)}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title">${b.name}</h3>
                <p class="card-sub">${b.theme} · ${b.district}</p>

                <ul class="card-facts">
                    <li><span class="k">Min. charge</span><span class="v">${money(b.minimumCharge)}</span></li>
                    <li><span class="k">Hours</span><span class="v">${b.openingHours}</span></li>
                </ul>

                <span class="card-cta">View details <span aria-hidden="true">→</span></span>
            </div>
        </a>
    </article>`;
}

function render(list, query) {
    if (!list.length) {
        els.cards.innerHTML = "";
        els.empty.hidden = false;
        els.emptyQuery.textContent = query;
        els.count.textContent = "No results";
        return;
    }

    els.empty.hidden = true;
    els.cards.innerHTML = list.map(cardHTML).join("");

    const total = BARS.length;
    els.count.textContent =
        list.length === total
            ? `${total} bars · facts only`
            : `${list.length} of ${total} bars`;
}

function applySearch(raw) {
    const query = raw.trim().toLowerCase();

    if (!query) {
        render(BARS, "");
        return;
    }

    const results = SEARCH_INDEX.filter((entry) => entry.text.includes(query)).map((e) => e.bar);
    render(results, raw.trim());
}

/* ---------- events ---------- */

els.input.addEventListener("input", () => {
    els.clear.hidden = els.input.value === "";
    applySearch(els.input.value);
});

els.clear.addEventListener("click", () => {
    els.input.value = "";
    els.clear.hidden = true;
    els.input.focus();
    applySearch("");
});

els.reset.addEventListener("click", () => {
    els.input.value = "";
    els.clear.hidden = true;
    applySearch("");
    els.input.focus();
});

els.chips.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    els.input.value = chip.dataset.q;
    els.clear.hidden = false;
    applySearch(chip.dataset.q);
    document.getElementById("bars").scrollIntoView({ behavior: "smooth", block: "start" });
});

els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("bars").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------- boot ---------- */

applySearch("");
