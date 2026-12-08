const Elements = {
    searchInput: document.getElementById("searchInput"),
    cards: document.getElementById("restaurantCards"),
    emptyState: document.getElementById("emptyState")
}

function priceStr(i) {
    return {
        price: `HKD$${i}`,
        label: `$$` // tmp
    }
}

/**
 * 
 * @param {typeof barType} b
 */
function cardHTML(b) {
    return /**html */`
    <article class="card" data-id="${b.id}" tabindex="0" role="button">
        <a href="./barDetails.html?id=${b.id}" class="card-link">
            <div class="card-media">
                <img class="card-img" src="${b.imgUrl}" alt="${b.name}">
                <span class="price-badge">Avg. HKD $${b.avgSpend}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title">${b.name}</h3>
                <p class="card-sub">${b.theme} · ${b.district}</p>
                
                <p class="card-desc">${b.desc}</p>
                <div class="card-tags">
                    <span class="tag">Min: $${b.minimumCharge}</span>
                    <span class="tag">${b.openingHours}</span>
                </div>
            </div>
        </a>
    </article>
    `;
}

function renderBars(bars) {
    if (bars.length === 0) {
        Elements.cards.innerHTML = "";
        Elements.emptyState.hidden = false;
    } else {
        Elements.emptyState.hidden = true;
        Elements.cards.innerHTML = bars.map(b => cardHTML(b)).join('');
    }
}

Elements.searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();

    const filteredBars = BARS.filter(b =>
        b.name.toLowerCase().includes(query) ||
        b.theme.toLowerCase().includes(query) ||
        b.district.toLowerCase().includes(query)
    )

    renderBars(filteredBars);
})

const clearBtn = document.getElementById("clearSearch");
Elements.searchInput.addEventListener("input", () => {
    clearBtn.hidden = Elements.searchInput.value === "";
})

clearBtn.addEventListener("click", () => {
    Elements.searchInput.value = "";
    clearBtn.hidden = true;
    renderBars(BARS);
})

renderBars(BARS);