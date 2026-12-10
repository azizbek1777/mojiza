/* =========================================================
   WORLD WONDERS — COMPLETE DATA & INTERACTIVE FUNCTIONALITY
========================================================= */

// 1. ALL 20 EXTRAORDINARY DESTINATIONS DATA
const destinationsData = [
    {
        id: 1,
        name: "Eiffel Tower",
        country: "France",
        region: "Europe",
        rating: 4.9,
        featured: true,
        bestTime: "April – October",
        duration: "3–4 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The wrought-iron icon of Paris, offering panoramic city views and glittering evening light shows.",
        fullDesc: "Rising gracefully above the Champ de Mars, the Eiffel Tower is the timeless symbol of French artistry and romance. Dine at Michelin-starred heights and watch Paris illuminate at twilight."
    },
    {
        id: 2,
        name: "Maldives",
        country: "Indian Ocean",
        region: "Indian Ocean",
        rating: 5.0,
        featured: true,
        bestTime: "November – April",
        duration: "5–7 Days",
        priceTier: "Ultra Luxury",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Overwater glass-floor villas suspended above crystal-clear turquoise lagoons and vibrant coral reefs.",
        fullDesc: "An archipelago of over 1,000 coral islands in the Indian Ocean, the Maldives defines private island serenity with overwater bungalows, bioluminescent beaches, and world-class diving."
    },
    {
        id: 3,
        name: "Santorini",
        country: "Greece",
        region: "Europe",
        rating: 4.9,
        featured: true,
        bestTime: "May – October",
        duration: "4–5 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Whitewashed cliffside villages and cobalt-blue domes overlooking the dramatic Aegean caldera.",
        fullDesc: "Perched high on volcanic cliffs in the Cyclades, Santorini enchants visitors with Oia's legendary sunsets, infinity plunge pools, and volcanic-soil vineyards."
    },
    {
        id: 4,
        name: "Burj Khalifa",
        country: "Dubai",
        region: "Middle East",
        rating: 4.8,
        featured: true,
        bestTime: "November – March",
        duration: "4–5 Days",
        priceTier: "Ultra Luxury",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The world's tallest architectural marvel piercing the Arabian sky above dazzling fountains.",
        fullDesc: "Standing at 828 meters in the heart of Downtown Dubai, Burj Khalifa offers sky-high observation lounges, choreographed fountain spectacles, and futuristic desert luxury."
    },
    {
        id: 5,
        name: "Taj Mahal",
        country: "India",
        region: "Asia",
        rating: 4.9,
        featured: true,
        bestTime: "October – March",
        duration: "2–3 Days",
        priceTier: "Heritage Luxury",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "An ivory-white marble mausoleum glowing softly in rose and gold hues along the Yamuna River.",
        fullDesc: "Built by Emperor Shah Jahan as an eternal monument to love, the Taj Mahal blends Persian, Islamic, and Indian architectural perfection inlaid with precious gemstones."
    },
    {
        id: 6,
        name: "Colosseum",
        country: "Italy",
        region: "Europe",
        rating: 4.8,
        featured: false,
        bestTime: "April – June",
        duration: "3–4 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Rome's monumental amphitheater where gladiatorial history echoes through ancient stone arches.",
        fullDesc: "The largest ancient amphitheater ever built stands at the center of Rome, offering private underground chamber tours and unforgettable views across the Roman Forum."
    },
    {
        id: 7,
        name: "Great Wall of China",
        country: "China",
        region: "Asia",
        rating: 4.9,
        featured: true,
        bestTime: "September – November",
        duration: "3–5 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "A Dragon-like stone fortress winding across misty mountain ridges for thousands of kilometers.",
        fullDesc: "Stretching across northern China's rugged peaks, the Great Wall is humanity's most ambitious engineering feat, best experienced at sunrise along quiet restored watchtowers."
    },
    {
        id: 8,
        name: "Machu Picchu",
        country: "Peru",
        region: "Americas",
        rating: 5.0,
        featured: true,
        bestTime: "May – September",
        duration: "4–6 Days",
        priceTier: "Expedition Luxury",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The lost 15th-century Inca citadel nestled high among emerald clouds in the Peruvian Andes.",
        fullDesc: "Accessible via scenic luxury trains or the ancient Inca Trail, Machu Picchu reveals precision dry-stone temples overlooking the dramatic Urubamba River gorge."
    },
    {
        id: 9,
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        rating: 4.8,
        featured: false,
        bestTime: "April – October",
        duration: "6–8 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Lush emerald rice terraces, sacred cliffside temples, and tranquil jungle infinity retreats.",
        fullDesc: "Known as the Island of the Gods, Bali harmonizes spiritual temple rituals in Ubud with dramatic ocean cliffs in Uluwatu and holistic wellness sanctuaries."
    },
    {
        id: 10,
        name: "Swiss Alps",
        country: "Switzerland",
        region: "Europe",
        rating: 5.0,
        featured: true,
        bestTime: "December – March / June – Sept",
        duration: "5–7 Days",
        priceTier: "Ultra Luxury",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Snow-crowned peaks, glacial lakes, and panoramic alpine railways in Zermatt and St. Moritz.",
        fullDesc: "Experience the pinnacle of European alpine elegance aboard the Glacier Express, surrounded by the iconic Matterhorn, crystalline lakes, and private wooden chalets."
    },
    {
        id: 11,
        name: "Petra",
        country: "Jordan",
        region: "Middle East",
        rating: 4.9,
        featured: false,
        bestTime: "March – May",
        duration: "3–4 Days",
        priceTier: "Expedition Luxury",
        image: "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The ancient Rose-Red City carved directly into towering sandstone canyon walls.",
        fullDesc: "Walk through the narrow Siq gorge to behold Al-Khazneh (The Treasury) illuminated by thousands of flickering candles beneath the desert stars."
    },
    {
        id: 12,
        name: "Niagara Falls",
        country: "Canada",
        region: "Americas",
        rating: 4.7,
        featured: false,
        bestTime: "June – September",
        duration: "2–3 Days",
        priceTier: "Classic Luxury",
        image: "https://images.unsplash.com/photo-1489447068241-b3490214e879?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Thundering emerald cascades shrouded in sunlit mist and dazzling nighttime illuminations.",
        fullDesc: "Straddling the border of Ontario, Horseshoe Falls unleashes millions of liters of water per minute, offering helicopter tours and private falls-view suites."
    },
    {
        id: 13,
        name: "Cappadocia",
        country: "Turkey",
        region: "Asia / Europe",
        rating: 4.9,
        featured: true,
        bestTime: "April – June / Sept – Oct",
        duration: "3–4 Days",
        priceTier: "Boutique Luxury",
        image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Surreal fairy chimneys and carved stone cave suites beneath hundreds of sunrise hot-air balloons.",
        fullDesc: "Drift silently over Göreme's sculpted valleys at dawn before returning to luxury subterranean cave hotels steeped in Anatolian hospitality."
    },
    {
        id: 14,
        name: "Mount Fuji",
        country: "Japan",
        region: "Asia",
        rating: 4.9,
        featured: false,
        bestTime: "November – May",
        duration: "3–5 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Japan's sacred symmetrical snow-capped volcano mirrored in serene Fuji Five Lakes.",
        fullDesc: "Framed by cherry blossoms in spring or crimson maple leaves in autumn, Mount Fuji inspires tranquility from private open-air ryokan hot springs."
    },
    {
        id: 15,
        name: "Grand Canyon",
        country: "USA",
        region: "Americas",
        rating: 4.8,
        featured: false,
        bestTime: "March – May / Sept – Nov",
        duration: "3–4 Days",
        priceTier: "Expedition Luxury",
        image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "A colossal tapestry of crimson layered rock sculpted over millions of years by the Colorado River.",
        fullDesc: "Witness sunset ignite the South Rim in fiery amber and violet hues, or soar below the canyon rim via private helicopter charter."
    },
    {
        id: 16,
        name: "Pyramids of Giza",
        country: "Egypt",
        region: "Africa",
        rating: 4.8,
        featured: false,
        bestTime: "October – April",
        duration: "3–4 Days",
        priceTier: "Heritage Luxury",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The last surviving Wonder of the Ancient World guarded by the enigmatic Great Sphinx.",
        fullDesc: "Standing timelessly on the edge of the Sahara, the Great Pyramids of Khufu, Khafre, and Menkaure offer private dawn access and Nile river cruises."
    },
    {
        id: 17,
        name: "Seychelles",
        country: "Seychelles",
        region: "Indian Ocean",
        rating: 4.9,
        featured: false,
        bestTime: "April – May / Oct – Nov",
        duration: "5–7 Days",
        priceTier: "Ultra Luxury",
        image: "https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Sculpted granite boulders framing powder-white coves and lush tropical nature reserves.",
        fullDesc: "An unspoiled sanctuary of 115 islands featuring Anse Source d'Argent, rare giant tortoises, and exclusive eco-luxury island hideaways."
    },
    {
        id: 18,
        name: "Venice",
        country: "Italy",
        region: "Europe",
        rating: 4.8,
        featured: false,
        bestTime: "April – June / Sept – Oct",
        duration: "3–4 Days",
        priceTier: "Luxury",
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "A floating Renaissance masterpiece of marble palazzos, arched bridges, and moonlit canals.",
        fullDesc: "Glide along the Grand Canal in a private wooden Riva boat, explore St. Mark's Basilica, and savor Venetian artistry in historic canal-side palaces."
    },
    {
        id: 19,
        name: "Iceland",
        country: "Iceland",
        region: "Europe",
        rating: 4.9,
        featured: false,
        bestTime: "September – March (Aurora)",
        duration: "5–7 Days",
        priceTier: "Expedition Luxury",
        image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "Land of fire and ice featuring dancing Northern Lights, black-sand beaches, and geothermal lagoons.",
        fullDesc: "Soak in mineral-rich blue waters surrounded by lava fields, explore crystal ice caves, and watch emerald auroras shimmer across Arctic skies."
    },
    {
        id: 20,
        name: "Samarkand",
        country: "Uzbekistan",
        region: "Central Asia",
        rating: 5.0,
        featured: true,
        bestTime: "April – June / Sept – Nov",
        duration: "3–5 Days",
        priceTier: "Heritage Luxury",
        image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=85",
        shortDesc: "The jewel of the Great Silk Road adorned with breathtaking turquoise-tiled domes and Registan Square.",
        fullDesc: "One of the world's oldest continuously inhabited cities, Samarkand dazzles with the majestic Registan ensemble, Shah-i-Zinda necropolis, and centuries of Timurid splendor."
    }
];

// 2. GALLERY DATA (12 CURATED IMAGES)
const galleryData = [
    { src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=85", title: "Registan Square at Dusk — Samarkand, Uzbekistan" },
    { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85", title: "Turquoise Lagoon Sanctuary — Maldives" },
    { src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=85", title: "Caldera Blue Domes — Santorini, Greece" },
    { src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85", title: "Alpine Majesty — Swiss Alps, Switzerland" },
    { src: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=900&q=85", title: "Sunrise Balloons — Cappadocia, Turkey" },
    { src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=900&q=85", title: "Andean Cloud Citadel — Machu Picchu, Peru" },
    { src: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=85", title: "Golden Hour in Paris — Eiffel Tower, France" },
    { src: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=900&q=85", title: "Sacred Horizon — Mount Fuji, Japan" },
    { src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85", title: "Marble Reflection — Taj Mahal, India" },
    { src: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=85", title: "Arctic Aurora — Iceland" },
    { src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=85", title: "Grand Canal Twilight — Venice, Italy" },
    { src: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=85", title: "Desert Eternity — Pyramids of Giza, Egypt" }
];

/* =========================================================
   3. DOM ELEMENTS & INITIALIZATION
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndNav();
    initCarousel();
    initDestinations();
    initGalleryLightbox();
    initScrollAnimationsAndCounters();
    initNewsletter();
    initBackToTop();
});

/* =========================================================
   4. HEADER, MOBILE NAV & SMOOTH SCROLLING
========================================================= */
function initHeaderAndNav() {
    const header = document.getElementById("header");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const headerSearchBtn = document.getElementById("headerSearchBtn");
    const searchInput = document.getElementById("searchInput");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    hamburgerBtn.addEventListener("click", () => {
        navbar.classList.toggle("open");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    headerSearchBtn.addEventListener("click", () => {
        const destSection = document.getElementById("destinations");
        destSection.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => searchInput.focus(), 600);
    });
}

/* =========================================================
   5. TOP 10 PREMIUM CAROUSEL
========================================================= */
function initCarousel() {
    const top10 = destinationsData.filter(d => d.featured).slice(0, 10);
    const track = document.getElementById("carouselTrack");
    const dotsContainer = document.getElementById("carouselDots");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const wrapper = document.getElementById("carouselWrapper");

    let currentIndex = 0;
    let slideInterval;

    top10.forEach((item, index) => {
        const slide = document.createElement("div");
        slide.className = "carousel-slide";
        slide.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="carousel-caption">
                <span class="slide-badge"><i class="fa-solid fa-crown"></i> #${index + 1} World Wonder • ${item.country}</span>
                <h3>${item.name}</h3>
                <p>${item.fullDesc}</p>
                <div class="carousel-meta">
                    <button class="btn btn-gold" onclick="openDestinationModal(${item.id})">
                        <span>Explore Wonder</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                    <span style="color: var(--gold-light); font-weight: 700;">
                        <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)} / 5.0
                    </span>
                </div>
            </div>
        `;
        track.appendChild(slide);

        const dot = document.createElement("div");
        dot.className = `carousel-dot ${index === 0 ? "active" : ""}`;
        dot.addEventListener("click", () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".carousel-dot");

    function goToSlide(index) {
        currentIndex = (index + top10.length) % top10.length;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => goToSlide(currentIndex + 1), 4800);
    }

    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    wrapper.addEventListener("mouseenter", stopAutoSlide);
    wrapper.addEventListener("mouseleave", startAutoSlide);

    startAutoSlide();
}

/* =========================================================
   6. 20 DESTINATIONS, REAL-TIME SEARCH, FILTER & MODAL
========================================================= */
function initDestinations() {
    const grid = document.getElementById("destinationsGrid");
    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const countryFilter = document.getElementById("countryFilter");
    const ratingSort = document.getElementById("ratingSort");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");

    // Populate unique countries
    const uniqueCountries = [...new Set(destinationsData.map(d => d.country))].sort();
    uniqueCountries.forEach(country => {
        const option = document.createElement("option");
        option.value = country;
        option.textContent = country;
        countryFilter.appendChild(option);
    });

    function renderStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        let html = "";
        for (let i = 0; i < fullStars; i++) {
            html += `<i class="fa-solid fa-star"></i>`;
        }
        if (halfStar) {
            html += `<i class="fa-solid fa-star-half-stroke"></i>`;
        }
        return html;
    }

    function renderCards(list) {
        grid.innerHTML = "";
        resultsCount.textContent = `Showing ${list.length} of ${destinationsData.length} destinations`;

        if (list.length === 0) {
            grid.classList.add("hidden");
            emptyState.classList.remove("hidden");
            return;
        }

        grid.classList.remove("hidden");
        emptyState.classList.add("hidden");

        list.forEach(item => {
            const card = document.createElement("article");
            card.className = "dest-card";
            card.innerHTML = `
                <div class="dest-img-wrap">
                    <img src="${item.image}" alt="${item.name}, ${item.country}" loading="lazy">
                    <span class="dest-country-badge">
                        <i class="fa-solid fa-location-dot"></i> ${item.country}
                    </span>
                    <span class="dest-rating-badge">
                        <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}
                    </span>
                </div>
                <div class="dest-body">
                    <h3 class="dest-title">${item.name}</h3>
                    <div class="dest-stars">
                        ${renderStars(item.rating)}
                        <span>(${item.rating.toFixed(1)})</span>
                    </div>
                    <p class="dest-desc">${item.shortDesc}</p>
                    <div class="dest-footer">
                        <button class="btn-details" onclick="openDestinationModal(${item.id})">
                            <span>Batafsil ko‘rish</span>
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function filterAndSort() {
        const query = searchInput.value.trim().toLowerCase();
        const selectedCountry = countryFilter.value;
        const sortBy = ratingSort.value;

        clearSearchBtn.classList.toggle("visible", query.length > 0);

        let filtered = destinationsData.filter(item => {
            const matchesName = item.name.toLowerCase().includes(query) ||
                                item.country.toLowerCase().includes(query);
            const matchesCountry = selectedCountry === "all" || item.country === selectedCountry;
            return matchesName && matchesCountry;
        });

        if (sortBy === "high-to-low") {
            filtered.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "low-to-high") {
            filtered.sort((a, b) => a.rating - b.rating);
        } else if (sortBy === "az") {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        }

        renderCards(filtered);
    }

    searchInput.addEventListener("input", filterAndSort);
    countryFilter.addEventListener("change", filterAndSort);
    ratingSort.addEventListener("change", filterAndSort);

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        filterAndSort();
        searchInput.focus();
    });

    resetFiltersBtn.addEventListener("click", () => {
        searchInput.value = "";
        countryFilter.value = "all";
        ratingSort.value = "default";
        filterAndSort();
    });

    // Initial render of all 20 destinations
    renderCards(destinationsData);

    // Modal closing handlers
    const modal = document.getElementById("destinationModal");
    const closeModalBtn = document.getElementById("closeModalBtn");

    closeModalBtn.addEventListener("click", () => modal.classList.remove("active"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });
}

// Global function for opening destination details modal
window.openDestinationModal = function(id) {
    const item = destinationsData.find(d => d.id === id);
    if (!item) return;

    const modal = document.getElementById("destinationModal");
    const modalBody = document.getElementById("modalBody");

    modalBody.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="modal-hero-img">
        <div class="modal-info">
            <div class="modal-header-row">
                <div>
                    <span class="section-tag">${item.country} • ${item.region}</span>
                    <h2>${item.name}</h2>
                </div>
                <div class="slide-badge" style="font-size: 1rem;">
                    <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)} / 5.0
                </div>
            </div>
            <p style="color: var(--text-muted); font-size: 1.05rem;">${item.fullDesc}</p>
            <div class="modal-highlights">
                <div class="highlight-pill">
                    <span>Best Season</span>
                    <strong>${item.bestTime}</strong>
                </div>
                <div class="highlight-pill">
                    <span>Recommended Stay</span>
                    <strong>${item.duration}</strong>
                </div>
                <div class="highlight-pill">
                    <span>Experience Tier</span>
                    <strong>${item.priceTier}</strong>
                </div>
            </div>
            <a href="#contact" class="btn btn-gold" onclick="document.getElementById('destinationModal').classList.remove('active')">
                <span>Inquire Private Journey</span>
                <i class="fa-solid fa-paper-plane"></i>
            </a>
        </div>
    `;

    modal.classList.add("active");
};

/* =========================================================
   7. MASONRY GALLERY & LIGHTBOX
========================================================= */
function initGalleryLightbox() {
    const galleryContainer = document.getElementById("masonryGallery");
    const lightbox = document.getElementById("lightboxOverlay");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    let currentImgIndex = 0;

    galleryData.forEach((photo, idx) => {
        const item = document.createElement("div");
        item.className = "masonry-item reveal";
        item.innerHTML = `
            <img src="${photo.src}" alt="${photo.title}" loading="lazy">
            <div class="masonry-overlay">
                <h4>${photo.title.split("—")[0]}</h4>
                <span>${photo.title.split("—")[1] || "World Wonders"}</span>
            </div>
        `;
        item.addEventListener("click", () => openLightbox(idx));
        galleryContainer.appendChild(item);
    });

    function openLightbox(index) {
        currentImgIndex = (index + galleryData.length) % galleryData.length;
        const photo = galleryData[currentImgIndex];
        lightboxImg.src = photo.src;
        lightboxTitle.textContent = photo.title;
        lightboxCounter.textContent = `${currentImgIndex + 1} / ${galleryData.length}`;
        lightbox.classList.add("active");
    }

    closeBtn.addEventListener("click", () => lightbox.classList.remove("active"));
    prevBtn.addEventListener("click", () => openLightbox(currentImgIndex - 1));
    nextBtn.addEventListener("click", () => openLightbox(currentImgIndex + 1));

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("active");
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") lightbox.classList.remove("active");
        if (e.key === "ArrowLeft") openLightbox(currentImgIndex - 1);
        if (e.key === "ArrowRight") openLightbox(currentImgIndex + 1);
    });
}

/* =========================================================
   8. SCROLL REVEAL & ANIMATED COUNTERS
========================================================= */
function initScrollAnimationsAndCounters() {
    const revealElements = document.querySelectorAll(".reveal");
    const statsSection = document.getElementById("statsSection");
    const statNumbers = document.querySelectorAll(".stat-number");
    let countersStarted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");

                if (entry.target === statsSection && !countersStarted) {
                    countersStarted = true;
                    animateCounters(statNumbers);
                }
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
}

function animateCounters(elements) {
    elements.forEach(el => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentVal = (target * eased).toFixed(decimals);
            el.textContent = `${currentVal}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = `${target.toFixed(decimals)}${suffix}`;
            }
        }

        requestAnimationFrame(update);
    });
}

/* =========================================================
   9. NEWSLETTER VALIDATION
========================================================= */
function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");
    const feedback = document.getElementById("newsletterFeedback");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            feedback.textContent = "Please enter your email address.";
            feedback.className = "form-feedback error";
            return;
        }

        if (!emailRegex.test(email)) {
            feedback.textContent = "Invalid email format. Please enter a valid address (e.g., name@domain.com).";
            feedback.className = "form-feedback error";
            return;
        }

        feedback.textContent = "Welcome aboard! Exclusive travel inspiration is on its way to your inbox.";
        feedback.className = "form-feedback success";
        emailInput.value = "";
    });
}

/* =========================================================
   10. BACK TO TOP BUTTON
========================================================= */
function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}