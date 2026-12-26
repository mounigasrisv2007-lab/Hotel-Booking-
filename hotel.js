
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>StayEase - Hotel Booking</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f7fb;
    color: #263449;
}

header {
    background: white;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 8px #00000010;
}

.brand {
    font-size: 27px;
    font-weight: bold;
    color: #2456a6;
}

nav a {
    text-decoration: none;
    color: #263449;
    margin-left: 25px;
    font-weight: bold;
    cursor: pointer;
}

nav a:hover {
    color: #2864bd;
}

.hero {
    background: linear-gradient(120deg, #d9edff, #b8dcf5);
    padding: 55px 7% 45px;
}

.hero h1 {
    font-size: 36px;
    margin-bottom: 15px;
    color: #183b68;
}

.hero p {
    margin-bottom: 28px;
    color: #52677d;
}

.search-panel {
    background: white;
    padding: 22px;
    border-radius: 14px;
    display: grid;
    grid-template-columns: repeat(5, 1fr) auto;
    gap: 14px;
    align-items: end;
}

label {
    display: block;
    font-weight: bold;
    font-size: 14px;
}

input, select {
    width: 100%;
    padding: 13px;
    margin-top: 9px;
    border: 1px solid #ccd5e0;
    border-radius: 7px;
    font-size: 14px;
    background: white;
}

button {
    padding: 12px 19px;
    background: #2864bd;
    color: white;
    border: none;
    border-radius: 7px;
    cursor: pointer;
    font-size: 14px;
    font-weight: bold;
}

button:hover {
    background: #174a91;
}

button:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.container {
    padding: 40px 7%;
}

.container h2 {
    color: #234c80;
    margin-bottom: 12px;
}

.subtitle {
    color: #77869a;
    margin-bottom: 25px;
}

.results-layout {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 25px;
}

.filters {
    background: white;
    padding: 22px;
    border-radius: 12px;
    height: fit-content;
}

.filter-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.clear-btn {
    background: none;
    color: #2864bd;
    padding: 5px;
}

.filter-group {
    margin-bottom: 24px;
}

.filter-group h4 {
    margin-bottom: 12px;
}

.filter-group label {
    font-weight: normal;
    margin: 10px 0;
}

.filter-group input[type="checkbox"],
.filter-group input[type="radio"] {
    width: auto;
    margin-right: 7px;
}

.filter-group input[type="range"] {
    padding: 0;
}

.filter-group input[type="number"] {
    width: 100%;
}

.results-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
}

.results-top select {
    width: 180px;
    margin: 0;
}

.hotel-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}

.hotel-card {
    background: white;
    border-radius: 13px;
    overflow: hidden;
    box-shadow: 0 3px 12px #0000000d;
}

.hotel-image {
    height: 155px;
    background: linear-gradient(130deg, #b6def5, #d8eafa);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 65px;
}

.hotel-info {
    padding: 20px;
}

.hotel-info h3 {
    margin-bottom: 8px;
    color: #273e59;
}

.location {
    color: #77869a;
    font-size: 14px;
    margin-bottom: 12px;
}

.stars {
    color: #d99037;
    margin-bottom: 10px;
}

.score {
    color: #2864a0;
    font-weight: bold;
    margin-bottom: 12px;
}

.amenities {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin: 13px 0;
}

.amenity {
    background: #eaf3fb;
    color: #42627e;
    padding: 6px 9px;
    border-radius: 5px;
    font-size: 12px;
}

.price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 18px;
}

.price {
    font-size: 21px;
    font-weight: bold;
    color: #244e83;
}

.price small {
    display: block;
    font-size: 12px;
    font-weight: normal;
    color: #8793a1;
    margin-top: 4px;
}

.empty {
    background: white;
    padding: 45px 20px;
    text-align: center;
    border-radius: 12px;
    color: #758399;
    grid-column: 1 / -1;
}

footer {
    text-align: center;
    background: #214b7e;
    color: white;
    padding: 22px;
    margin-top: 35px;
}

/* Modal */

.modal {
    display: none;
    position: fixed;
    inset: 0;
    background: #0009;
    z-index: 10;
    align-items: center;
    justify-content: center;
    padding: 15px;
    overflow-y: auto;
}

.modal-content {
    background: white;
    width: 100%;
    max-width: 550px;
    max-height: 90vh;
    overflow-y: auto;
    border-radius: 14px;
    padding: 25px;
    margin: auto;
}

.modal-content h2 {
    color: #2456a6;
    margin-bottom: 18px;
}

.modal-content label {
    margin-top: 14px;
}

.modal-content p {
    margin: 12px 0;
    line-height: 1.6;
}

.modal-actions {
    display: flex;
    gap: 10px;
    margin-top: 20px;
    flex-wrap: wrap;
}

.secondary {
    background: #e8edf4;
    color: #263449;
}

.booking-card {
    background: #f5f8fc;
    border: 1px solid #dce5ef;
    padding: 17px;
    border-radius: 10px;
    margin-bottom: 15px;
    line-height: 1.8;
}

.confirm-code {
    background: #e8f4ff;
    padding: 15px;
    text-align: center;
    border: 1px dashed #2864bd;
    margin: 15px 0;
    border-radius: 8px;
    font-weight: bold;
    letter-spacing: 2px;
    overflow-wrap: anywhere;
}

.total {
    background: #f1f6fc;
    padding: 15px;
    border-radius: 8px;
    line-height: 1.9;
    margin-top: 15px;
}

.hidden {
    display: none;
}

@media(max-width: 950px) {
    .search-panel {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media(max-width: 700px) {
    header {
        flex-direction: column;
        gap: 15px;
    }

    nav a {
        margin: 0 8px;
    }

    .hero h1 {
        font-size: 27px;
    }

    .search-panel {
        grid-template-columns: 1fr;
    }

    .results-layout {
        grid-template-columns: 1fr;
    }

    .hotel-grid {
        grid-template-columns: 1fr;
    }
}
</style>
</head>

<body>

<header>
    <div class="brand">StayEase</div>
    <nav>
        <a href="#search">Find Hotels</a>
        <a href="#bookings" onclick="showBookings(event)">My Bookings</a>
    </nav>
</header>

<section class="hero" id="search">
    <h1>Find a Stay Worth Remembering</h1>
    <p>Search, explore and book your favourite hotels.</p>

    <form id="searchForm" class="search-panel">
        <label>
            Destination
            <input id="destination" list="cities"
                   placeholder="Enter city" required>
            <datalist id="cities"></datalist>
        </label>

        <label>
            Check-in
            <input type="date" id="checkin" required>
        </label>

        <label>
            Check-out
            <input type="date" id="checkout" required>
        </label>

        <label>
            Adults
            <input type="number" id="adults"
                   min="1" max="10" value="2" required>
        </label>

        <label>
            Rooms
            <input type="number" id="rooms"
                   min="1" max="5" value="1" required>
        </label>

        <button type="submit">Search Hotels</button>
    </form>
</section>

<main class="container">
    <h2>Available Hotels</h2>
    <p class="subtitle" id="searchSummary">
        Search to see hotels.
    </p>

    <div class="results-layout">

        <aside class="filters">
            <div class="filter-heading">
                <h3>Filters</h3>
                <button class="clear-btn" onclick="clearFilters()">
                    Clear All
                </button>
            </div>

            <div class="filter-group">
                <h4 id="priceLabel">Maximum Price: ₹10000</h4>
                <input type="range" id="maxPrice"
                       min="1000" max="10000"
                       step="500" value="10000">
            </div>

            <div class="filter-group">
                <h4>Star Rating</h4>
                <label><input type="checkbox" class="starFilter" value="3"> 3 Stars</label>
                <label><input type="checkbox" class="starFilter" value="4"> 4 Stars</label>
                <label><input type="checkbox" class="starFilter" value="5"> 5 Stars</label>
            </div>

            <div class="filter-group">
                <h4>Guest Score</h4>
                <label><input type="radio" name="score" value="all" checked> All</label>
                <label><input type="radio" name="score" value="8"> 8+</label>
                <label><input type="radio" name="score" value="9"> 9+</label>
            </div>

            <div class="filter-group">
                <h4>Amenities</h4>
                <div id="amenityFilters"></div>
            </div>
        </aside>

        <section>
            <div class="results-top">
                <span id="hotelCount">0 hotels found</span>
                <select id="sortBy">
                    <option value="recommended">Recommended</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                </select>
            </div>

            <div class="hotel-grid" id="hotelList">
                <div class="empty">
                    Search to see available hotels.
                </div>
            </div>
        </section>
    </div>
</main>

<footer>
    © 2026 StayEase. Your comfort, our priority.
</footer>

<!-- Booking modal -->
<div class="modal" id="bookingModal">
    <div class="modal-content" id="modalContent"></div>
</div>

<script>
// HOTEL DATA

const hotels = [
    {
        id: 1,
        name: "The Grand Palace",
        city: "Coimbatore",
        stars: 5,
        score: 9.2,
        price: 3500,
        emoji: "🏨",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation", "Parking"],
        rooms: [
            {name:"Standard Room", price:3500, stock:5, guests:2},
            {name:"Deluxe Room", price:4500, stock:4, guests:2},
            {name:"Family Suite", price:5500, stock:3, guests:4}
        ]
    },
    {
        id: 2,
        name: "Royal Orchid Hotel",
        city: "Coimbatore",
        stars: 4,
        score: 8.7,
        price: 2800,
        emoji: "🏩",
        amenities: ["Wi-Fi", "AC", "Breakfast", "Parking"],
        rooms: [
            {name:"Standard Room", price:2800, stock:5, guests:2},
            {name:"Deluxe Room", price:3500, stock:4, guests:2},
            {name:"Premium Suite", price:4200, stock:3, guests:3}
        ]
    },
    {
        id: 3,
        name: "Mountain View Resort",
        city: "Ooty",
        stars: 5,
        score: 9.4,
        price: 4200,
        emoji: "🏡",
        amenities: ["Wi-Fi", "Pool", "Breakfast", "Free Cancellation", "Parking"],
        rooms: [
            {name:"Garden Room", price:4200, stock:4, guests:2},
            {name:"Mountain Suite", price:5000, stock:3, guests:3},
            {name:"Family Villa", price:5500, stock:3, guests:4}
        ]
    },
    {
        id: 4,
        name: "Green Valley Inn",
        city: "Ooty",
        stars: 3,
        score: 8.2,
        price: 2200,
        emoji: "🏨",
        amenities: ["Wi-Fi", "AC", "Parking"],
        rooms: [
            {name:"Standard Room", price:2200, stock:5, guests:2},
            {name:"Deluxe Room", price:2900, stock:4, guests:2},
            {name:"Family Room", price:3400, stock:3, guests:4}
        ]
    },
    {
        id: 5,
        name: "Marina Grand Hotel",
        city: "Chennai",
        stars: 5,
        score: 9.1,
        price: 4800,
        emoji: "🏢",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Parking"],
        rooms: [
            {name:"Standard Room", price:4800, stock:5, guests:2},
            {name:"Executive Room", price:5200, stock:4, guests:2},
            {name:"Luxury Suite", price:5500, stock:3, guests:4}
        ]
    },
    {
        id: 6,
        name: "City Comfort Stay",
        city: "Chennai",
        stars: 3,
        score: 8.5,
        price: 2500,
        emoji: "🏩",
        amenities: ["Wi-Fi", "AC", "Breakfast"],
        rooms: [
            {name:"Standard Room", price:2500, stock:5, guests:2},
            {name:"Deluxe Room", price:3100, stock:4, guests:2},
            {name:"Family Room", price:3700, stock:3, guests:4}
        ]
    },
    {
        id: 7,
        name: "Skyline Suites",
        city: "Bangalore",
        stars: 5,
        score: 9.3,
        price: 4500,
        emoji: "🏨",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Parking"],
        rooms: [
            {name:"Standard Room", price:4500, stock:5, guests:2},
            {name:"Business Suite", price:5000, stock:4, guests:2},
            {name:"Luxury Suite", price:5500, stock:3, guests:4}
        ]
    },
    {
        id: 8,
        name: "Ocean Pearl Resort",
        city: "Goa",
        stars: 5,
        score: 9.5,
        price: 5200,
        emoji: "🏝️",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation"],
        rooms: [
            {name:"Sea View Room", price:5200, stock:4, guests:2},
            {name:"Deluxe Suite", price:5500, stock:3, guests:3},
            {name:"Beach Villa", price:5500, stock:3, guests:4}
        ]
    },
    {
        id: 9,
        name: "Sunshine Residency",
        city: "Mumbai",
        stars: 4,
        score: 8.8,
        price: 3800,
        emoji: "🏢",
        amenities: ["Wi-Fi", "AC", "Breakfast", "Parking"],
        rooms: [
            {name:"Standard Room", price:3800, stock:5, guests:2},
            {name:"Deluxe Room", price:4500, stock:4, guests:2},
            {name:"Family Suite", price:5200, stock:3, guests:4}
        ]
    },
    {
        id: 10,
        name: "Pink City Palace",
        city: "Jaipur",
        stars: 4,
        score: 9.0,
        price: 3200,
        emoji: "🏰",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast"],
        rooms: [
            {name:"Heritage Room", price:3200, stock:5, guests:2},
            {name:"Royal Room", price:4200, stock:4, guests:2},
            {name:"Royal Suite", price:5200, stock:3, guests:4}
        ]
    },
    {
        id: 11,
        name: "Capital Comfort Hotel",
        city: "Delhi",
        stars: 3,
        score: 8.4,
        price: 2600,
        emoji: "🏨",
        amenities: ["Wi-Fi", "AC", "Parking"],
        rooms: [
            {name:"Standard Room", price:2600, stock:5, guests:2},
            {name:"Deluxe Room", price:3300, stock:4, guests:2},
            {name:"Executive Suite", price:4100, stock:3, guests:4}
        ]
    },
    {
        id: 12,
        name: "Lake View Residency",
        city: "Mysore",
        stars: 4,
        score: 8.9,
        price: 3000,
        emoji: "🏡",
        amenities: ["Wi-Fi", "Pool", "Breakfast", "Parking"],
        rooms: [
            {name:"Standard Room", price:3000, stock:5, guests:2},
            {name:"Deluxe Room", price:3900, stock:4, guests:2},
            {name:"Family Suite", price:4800, stock:3, guests:4}
        ]
    }
];

const amenities = [
    "Wi-Fi", "Pool", "AC", "Breakfast",
    "Free Cancellation", "Parking"
];

let currentSearch = null;
let selectedHotel = null;
let selectedRoom = null;

const bookingKey = "hotel:bookings";

function getBookings() {
    try {
        return JSON.parse(localStorage.getItem(bookingKey)) || [];
    } catch {
        return [];
    }
}

function saveBookings(bookings) {
    localStorage.setItem(bookingKey, JSON.stringify(bookings));
}

function formatDate(date) {
    return date.toLocaleDateString("en-IN");
}

function dateFromInput(value) {
    const [y,m,d] = value.split("-").map(Number);
    return new Date(y, m-1, d);
}

function dateString(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth()+1).padStart(2,"0");
    const d = String(date.getDate()).padStart(2,"0");
    return `${y}-${m}-${d}`;
}

// SET MINIMUM DATE

const today = new Date();
today.setHours(0,0,0,0);

document.getElementById("checkin").min = dateString(today);
document.getElementById("checkout").min = dateString(today);

document.getElementById("checkin").addEventListener("change", () => {
    const value = document.getElementById("checkin").value;
    document.getElementById("checkout").min = value;

    if (document.getElementById("checkout").value <= value) {
        const next = dateFromInput(value);
        next.setDate(next.getDate()+1);
        document.getElementById("checkout").value = dateString(next);
    }
});

// CITY SUGGESTIONS

const cities = [...new Set(hotels.map(h => h.city))];

document.getElementById("cities").innerHTML =
    cities.map(city => `<option value="${city}">`).join("");

// AMENITY FILTERS

document.getElementById("amenityFilters").innerHTML =
    amenities.map(a => `
        <label>
            <input type="checkbox" class="amenityFilter" value="${a}">
            ${a}
        </label>
    `).join("");

// SEARCH

document.getElementById("searchForm").addEventListener("submit", e => {
    e.preventDefault();

    const destination =
        document.getElementById("destination").value.trim();

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const adults = Number(document.getElementById("adults").value);
    const rooms = Number(document.getElementById("rooms").value);

    if (!destination || !checkin || !checkout) {
        alert("Please fill all search fields.");
        return;
    }

    const start = dateFromInput(checkin);
    const end = dateFromInput(checkout);
    const nights = Math.round((end-start)/86400000);

    if (start < today) {
        alert("Check-in must be today or a future date.");
        return;
    }

    if (nights < 1 || nights > 30) {
        alert("Stay must be between 1 and 30 nights.");
        return;
    }

    if (adults < 1 || adults > 10 || rooms < 1 || rooms > 5) {
        alert("Adults must be 1-10 and rooms must be 1-5.");
        return;
    }

    currentSearch = {
        destination,
        checkin,
        checkout,
        adults,
        rooms,
        nights
    };

    document.getElementById("searchSummary").textContent =
        `Hotels in ${destination} | ${formatDate(start)} to ${formatDate(end)}`;

    renderHotels();
});

// PRICE CALCULATION

function nightlyRate(basePrice, date) {
    let price = basePrice;

    // Friday and Saturday: 25% extra
    if (date.getDay() === 5 || date.getDay() === 6) {
        price *= 1.25;
    }

    // December: 30% extra
    if (date.getMonth() === 11) {
        price *= 1.30;
    }

    return price;
}

function calculatePrice(basePrice, search, includedGuests = 2) {
    let subtotal = 0;
    let date = dateFromInput(search.checkin);

    for (let i=0; i<search.nights; i++) {
        subtotal += nightlyRate(basePrice, date) * search.rooms;
        date.setDate(date.getDate()+1);
    }

    const extraGuests = Math.max(
        0, search.adults - includedGuests * search.rooms
    );

    const extraCharge = extraGuests * 500 * search.nights;
    const taxable = subtotal + extraCharge;
    const gstRate = taxable <= 7500 ? 0.12 : 0.18;
    const gst = taxable * gstRate;

    return {
        subtotal,
        extraCharge,
        gst,
        gstRate,
        total: taxable + gst
    };
}

// ROOM AVAILABILITY

function isAvailable(hotel, room, search) {
    const bookings = getBookings();

    const overlapping = bookings.filter(b => {
        return b.status === "Confirmed" &&
            b.hotelId === hotel.id &&
            b.roomType === room.name &&
            search.checkin < b.checkout &&
            search.checkout > b.checkin;
    });

    const bookedRooms = overlapping.reduce(
        (sum,b) => sum + Number(b.rooms), 0
    );

    return room.stock - bookedRooms >= search.rooms;
}

// HOTEL DISPLAY PRICE

function getDisplayPrice(hotel) {
    return Math.min(...hotel.rooms.map(r => r.price));
}

// FILTER AND SORT

function renderHotels() {
    const list = document.getElementById("hotelList");

    if (!currentSearch) {
        return;
    }

    const maxPrice = Number(document.getElementById("maxPrice").value);
    document.getElementById("priceLabel").textContent =
        `Maximum Price: ₹${maxPrice}`;

    const checkedStars = [...document.querySelectorAll(".starFilter:checked")]
        .map(x => Number(x.value));

    const minScore = Number(
        document.querySelector('input[name="score"]:checked').value
    );

    const selectedAmenities = [
        ...document.querySelectorAll(".amenityFilter:checked")
    ].map(x => x.value);

    let results = hotels.filter(h => {
        if (h.city.toLowerCase() !==
            currentSearch.destination.toLowerCase()) return false;

        if (getDisplayPrice(h) > maxPrice) return false;

        if (checkedStars.length && !checkedStars.includes(h.stars))
            return false;

        if (minScore !== 0 && h.score < minScore)
            return false;

        if (!selectedAmenities.every(a => h.amenities.includes(a)))
            return false;

        if (!h.rooms.some(r =>
            isAvailable(h, r, currentSearch))) return false;

        return true;
    });

    const sort = document.getElementById("sortBy").value;

    if (sort === "low") {
        results.sort((a,b) => getDisplayPrice(a)-getDisplayPrice(b));
    } else if (sort === "high") {
        results.sort((a,b) => getDisplayPrice(b)-getDisplayPrice(a));
    } else if (sort === "rating") {
        results.sort((a,b) => b.score-a.score);
    }

    document.getElementById("hotelCount").textContent =
        `${results.length} hotels found`;

    if (!results.length) {
        list.innerHTML = `
            <div class="empty">
                <h3>No hotels found</h3>
                <p>Try changing your destination or filters.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = results.map(h => `
        <article class="hotel-card">
            <div class="hotel-image">${h.emoji}</div>
            <div class="hotel-info">
                <h3>${h.name}</h3>
                <p class="location">📍 ${h.city}</p>
                <div class="stars">${"★".repeat(h.stars)}${"☆".repeat(5-h.stars)}</div>
                <p class="score">Guest Score: ${h.score}/10</p>

                <div class="amenities">
                    ${h.amenities.map(a =>
                        `<span class="amenity">${a}</span>`
                    ).join("")}
                </div>

                <div class="price-row">
                    <div class="price">
                        ₹${getDisplayPrice(h).toLocaleString("en-IN")}
                        <small>Starting price / room / night</small>
                    </div>
                    <button onclick="viewHotel(${h.id})">
                        View Details
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

// FILTER EVENTS

document.getElementById("maxPrice").addEventListener("input", renderHotels);
document.getElementById("sortBy").addEventListener("change", renderHotels);

document.querySelectorAll(".starFilter, .amenityFilter, input[name='score']")
    .forEach(input => input.addEventListener("change", renderHotels));

function clearFilters() {
    document.getElementById("maxPrice").value = 10000;

    document.querySelectorAll(
        ".starFilter, .amenityFilter"
    ).forEach(x => x.checked = false);

    document.querySelector(
        'input[name="score"][value="all"]'
    ).checked = true;

    document.getElementById("sortBy").value = "recommended";

    renderHotels();
}

// MODAL

function openModal(content) {
    document.getElementById("modalContent").innerHTML = content;
    document.getElementById("bookingModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}

document.getElementById("bookingModal").addEventListener("click", e => {
    if (e.target.id === "bookingModal") closeModal();
});

// HOTEL DETAILS

function viewHotel(id) {
    const hotel = hotels.find(h => h.id === id);
    selectedHotel = hotel;

    const availableRooms = hotel.rooms.filter(r =>
        isAvailable(hotel, r, currentSearch)
    );

    const roomOptions = availableRooms.map((r,i) => `
        <option value="${i}">
            ${r.name} - ₹${r.price.toLocaleString("en-IN")} per night
        </option>
    `).join("");

    openModal(`
        <h2>${hotel.name}</h2>
        <p>📍 ${hotel.city}</p>
        <p>⭐ ${hotel.stars} Stars | Guest Score: ${hotel.score}/10</p>
        <p><b>Amenities:</b> ${hotel.amenities.join(", ")}</p>
        <p><b>Available Room Types</b></p>

        ${availableRooms.length ? `
            <label>
                Select Room
                <select id="roomChoice">${roomOptions}</select>
            </label>

            <div class="modal-actions">
                <button onclick="showBookingForm()">Book Now</button>
                <button class="secondary" onclick="closeModal()">Close</button>
            </div>
        ` : `
            <p>No rooms available for your selected dates.</p>
            <button onclick="closeModal()">Close</button>
        `}
    `);
}

// BOOKING FORM

function showBookingForm() {
    const index = Number(document.getElementById("roomChoice").value);
    selectedRoom = selectedHotel.rooms.filter(r =>
        isAvailable(selectedHotel, r, currentSearch)
    )[index];

    if (!selectedRoom) {
        alert("Please select an available room.");
        return;
    }

    const bill = calculatePrice(
        selectedRoom.price,
        currentSearch,
        selectedRoom.guests
    );

    openModal(`
        <h2>Complete Your Booking</h2>

        <p><b>Hotel:</b> ${selectedHotel.name}</p>
        <p><b>Room:</b> ${selectedRoom.name}</p>
        <p><b>Dates:</b> ${formatDate(dateFromInput(currentSearch.checkin))}
        - ${formatDate(dateFromInput(currentSearch.checkout))}</p>
        <p><b>Guests:</b> ${currentSearch.adults}</p>
        <p><b>Rooms:</b> ${currentSearch.rooms}</p>

        <label>
            Guest Name
            <input id="guestName" placeholder="Enter your full name">
        </label>

        <label>
            Email Address
            <input id="guestEmail" type="email" placeholder="Enter email">
        </label>

        <label>
            Phone Number
            <input id="guestPhone" type="tel"
                   maxlength="10" placeholder="10-digit mobile number">
        </label>

        <div class="total">
            <b>Price Details</b><br>
            Room charges: ₹${bill.subtotal.toFixed(2)}<br>
            Extra guest charges: ₹${bill.extraCharge.toFixed(2)}<br>
            GST (${bill.gstRate*100}%): ₹${bill.gst.toFixed(2)}<br>
            <hr>
            <b>Total: ₹${bill.total.toFixed(2)}</b>
        </div>

        <div class="modal-actions">
            <button onclick="confirmBooking()">Confirm Booking</button>
            <button class="secondary" onclick="viewHotel(${selectedHotel.id})">Back</button>
        </div>
    `);
}

// BOOKING CONFIRMATION

function confirmBooking() {
    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();

    if (!name || !email || !phone) {
        alert("Please fill all guest details.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!isAvailable(selectedHotel, selectedRoom, currentSearch)) {
        alert("Sorry, this room is no longer available.");
        closeModal();
        renderHotels();
        return;
    }

    const bill = calculatePrice(
        selectedRoom.price,
        currentSearch,
        selectedRoom.guests
    );

    const bookingId = "SE" + Date.now().toString().slice(-9);

    const booking = {
        id: bookingId,
        hotelId: selectedHotel.id,
        hotel: selectedHotel.name,
        city: selectedHotel.city,
        roomType: selectedRoom.name,
        name,
        email,
        phone,
        checkin: currentSearch.checkin,
        checkout: currentSearch.checkout,
        adults: currentSearch.adults,
        rooms: currentSearch.rooms,
        nights: currentSearch.nights,
        total: bill.total,
        status: "Confirmed",
        createdAt: new Date().toISOString()
    };

    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);

    openModal(`
        <h2>🎉 Booking Confirmed!</h2>
        <p>Your booking has been successfully saved.</p>

        <div class="confirm-code">
            BOOKING ID<br><br>${bookingId}
        </div>

        <div class="booking-card">
            <b>${booking.hotel}</b><br>
            Room: ${booking.roomType}<br>
            Guest: ${booking.name}<br>
            Check-in: ${formatDate(dateFromInput(booking.checkin))}<br>
            Check-out: ${formatDate(dateFromInput(booking.checkout))}<br>
            Total Amount: ₹${booking.total.toFixed(2)}<br>
            Status: Confirmed
        </div>

        <p>Demo confirmation reference. No actual payment has been processed.</p>
        <button onclick="closeModal();showBookings();">View My Bookings</button>
    `);

    renderHotels();
}

// MY BOOKINGS

function showBookings(event) {
    if (event) event.preventDefault();

    const bookings = getBookings();

    let content = `
        <h2>My Bookings</h2>
    `;

    if (!bookings.length) {
        content += `<p>You have no bookings yet.</p>`;
    }

    bookings.forEach(b => {
        const hotel = hotels.find(h => h.id === b.hotelId);
        const canCancel = b.status === "Confirmed" &&
            new Date(b.checkin + "T00:00:00").getTime() -
            Date.now() >= 24*60*60*1000;

        content += `
            <div class="booking-card">
                <b>${b.hotel}</b><br>
                Booking ID: ${b.id}<br>
                Room: ${b.roomType}<br>
                Guest: ${b.name}<br>
                Check-in: ${formatDate(dateFromInput(b.checkin))}<br>
                Check-out: ${formatDate(dateFromInput(b.checkout))}<br>
                Rooms: ${b.rooms}<br>
                Total: ₹${b.total.toFixed(2)}<br>
                Status: <b>${b.status}</b><br>

                ${b.status === "Confirmed" && canCancel ? `
                    <button class="secondary"
                        onclick="cancelBooking('${b.id}')">
                        Cancel Booking
                    </button>
                ` : ""}

                ${b.status === "Cancelled" ? `
                    <p>Cancellation recorded. Refund handling is not connected to a payment service.</p>
                ` : ""}

                ${b.status === "Confirmed" && !canCancel ? `
                    <p>Cancellation is unavailable within 24 hours of check-in.</p>
                ` : ""}
            </div>
        `;
    });

    content += `
        <button class="secondary" onclick="closeModal()">Close</button>
    `;

    openModal(content);
}

// CANCEL BOOKING

function cancelBooking(id) {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === id);

    if (!booking || booking.status !== "Confirmed") {
        alert("Booking cannot be cancelled.");
        return;
    }

    const hoursBefore =
        (new Date(booking.checkin + "T00:00:00").getTime() -
        Date.now()) / 3600000;

    if (hoursBefore < 24) {
        alert("Cancellation is allowed only at least 24 hours before check-in.");
        return;
    }

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    booking.status = "Cancelled";
    booking.cancelledAt = new Date().toISOString();

    saveBookings(bookings);

    alert("Booking cancelled successfully. Refund processing is not connected in this demo.");

    showBookings();
    renderHotels();
}

// INITIAL PAGE

renderHotels();
</script>

</body>
</html>