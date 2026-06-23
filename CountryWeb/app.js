function getFlagEmoji(countryCode) {
    if (!countryCode) return "🏳️";
    const codePoints = countryCode.toUpperCase().split('').map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
}

const initialCountries = [
    {
        id: "usa",
        name: "USA",
        code: "US",
        mainText: "Spojené státy americké. Prozkoumej úchvatná místa, divokou přírodu i velkoměsta na autorských fotografiích.",
        photos: [
            { img: "Podklady/IMG_0896.jpeg", desc: "Pohled na krajinu a cestu" },
            { img: "Podklady/IMG_0960.jpeg", desc: "Americká příroda státu Montana" },
            { img: "Podklady/IMG_1052.jpeg", desc: "Městská architektura a ulice" },
            { img: "Podklady/IMG_1274.jpeg", desc: "Interiér / detailní pohled na výšku" }
        ]
    },
    { id: "cesko", name: "Česká republika", code: "CZ", mainText: "Česká republika je srdcem Evropy. Zatím zde nejsou nahrané žádné fotografie.", photos: [] },
    { id: "kanada", name: "Kanada", code: "CA", mainText: "Kanada je země javorového listu, rozlehlých lesů a ledovcových jezer. Čeká na nahrání fotografií.", photos: [] }
];

let appState = { countries: [] };

function initApp() {
    const savedData = localStorage.getItem('amos_gallery_data');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        const hasOldData = parsedData.some(c => c.id === 'italie' || !c.code);
        if (hasOldData) {
            appState.countries = initialCountries;
            localStorage.setItem('amos_gallery_data', JSON.stringify(initialCountries));
        } else {
            appState.countries = parsedData;
        }
    } else {
        appState.countries = initialCountries;
        localStorage.setItem('amos_gallery_data', JSON.stringify(initialCountries));
    }
    renderCountriesGrid();
    setupLightboxEvents();
}

function renderCountriesGrid() {
    const grid = document.getElementById('countries-grid');
    if (!grid) return;
    grid.innerHTML = '';
    appState.countries.forEach(country => {
        const tile = document.createElement('div');
        tile.className = 'country-tile-emoji';
        tile.textContent = getFlagEmoji(country.code);
        tile.addEventListener('click', () => openCountryDetail(country.id));
        grid.appendChild(tile);
    });
}

function openCountryDetail(countryId) {
    const country = appState.countries.find(c => c.id === countryId);
    if (!country) return;

    document.getElementById('country-title').textContent = country.name;
    document.getElementById('main-gallery-desc').textContent = country.mainText;

    const subPhotosContainer = document.getElementById('sub-photos-container');
    subPhotosContainer.innerHTML = '';

    if (country.photos.length === 0) {
        subPhotosContainer.innerHTML = '<div class="main-info-card" style="text-align:center; font-weight:700;">Zatím zde nejsou žádné fotografie. Přidejte je přes administraci.</div>';
    } else {
        country.photos.forEach(photo => {
            const card = document.createElement('div');
            card.className = 'photo-card';
            const wrapper = document.createElement('div');
            wrapper.className = 'photo-card-img-wrapper';
            const img = document.createElement('img');
            img.src = photo.img;
            card.addEventListener('click', () => openLightbox(photo.img, photo.desc));
            const text = document.createElement('div');
            text.className = 'photo-card-text';
            text.textContent = photo.desc;
            wrapper.appendChild(img);
            card.appendChild(wrapper);
            card.appendChild(text);
            subPhotosContainer.appendChild(card);
        });
    }
    switchView('detail-view');
}

function switchView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    window.scrollTo(0, 0);
}

function openLightbox(imgSrc, descText) {
    const modal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc;
    document.getElementById('lightbox-text').textContent = descText;
    modal.classList.add('active');
}

function setupLightboxEvents() {
    const modal = document.getElementById('lightbox-modal');
    const closeBtn = document.getElementById('lightbox-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
}

if (document.getElementById('back-btn')) {
    document.getElementById('back-btn').addEventListener('click', () => switchView('home-view'));
}

window.onload = initApp;