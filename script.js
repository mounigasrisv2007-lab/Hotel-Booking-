
// ======================================
// STAYEASE - HOTEL BOOKING APPLICATION
// ======================================

// SAMPLE HOTEL DATA (12 HOTELS)

const hotels = [
    {
        id: 1,
        name: "The Grand Palace",
        city: "Coimbatore",
        price: 3500,
        stars: 5,
        score: 9.2,
        roomsAvailable: 5,
        image: "🏨",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation", "Parking"]
    },
    {
        id: 2,
        name: "Royal Orchid Hotel",
        city: "Coimbatore",
        price: 2800,
        stars: 4,
        score: 8.7,
        roomsAvailable: 4,
        image: "🏩",
        amenities: ["Wi-Fi", "AC", "Breakfast", "Parking"]
    },
    {
        id: 3,
        name: "Green Valley Resort",
        city: "Ooty",
        price: 4200,
        stars: 5,
        score: 9.5,
        roomsAvailable: 3,
        image: "🌲",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation"]
    },
    {
        id: 4,
        name: "Sunshine Residency",
        city: "Chennai",
        price: 2200,
        stars: 3,
        score: 8.1,
        roomsAvailable: 6,
        image: "🏨",
        amenities: ["Wi-Fi", "AC", "Parking"]
    },
    {
        id: 5,
        name: "Lake View Hotel",
        city: "Bangalore",
        price: 3800,
        stars: 4,
        score: 9.0,
        roomsAvailable: 4,
        image: "🌊",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Parking"]
    },
    {
        id: 6,
        name: "Ocean Pearl Resort",
        city: "Goa",
        price: 5500,
        stars: 5,
        score: 9.4,
        roomsAvailable: 3,
        image: "🏖️",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation"]
    },
    {
        id: 7,
        name: "City Comfort Inn",
        city: "Mumbai",
        price: 3000,
        stars: 3,
        score: 8.3,
        roomsAvailable: 5,
        image: "🏢",
        amenities: ["Wi-Fi", "AC", "Breakfast", "Parking"]
    },
    {
        id: 8,
        name: "The Heritage Stay",
        city: "Jaipur",
        price: 4600,
        stars: 5,
        score: 9.6,
        roomsAvailable: 4,
        image: "🏰",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation", "Parking"]
    },
    {
        id: 9,
        name: "Metro Grand Hotel",
        city: "Delhi",
        price: 2600,
        stars: 3,
        score: 8.4,
        roomsAvailable: 6,
        image: "🏨",
        amenities: ["Wi-Fi", "AC", "Parking"]
    },
    {
        id: 10,
        name: "Silver Oak Suites",
        city: "Mysore",
        price: 3200,
        stars: 4,
        score: 8.9,
        roomsAvailable: 5,
        image: "🌳",
        amenities: ["Wi-Fi", "AC", "Breakfast", "Free Cancellation"]
    },
    {
        id: 11,
        name: "Blue Sky Residency",
        city: "Hyderabad",
        price: 2400,
        stars: 3,
        score: 8.2,
        roomsAvailable: 4,
        image: "🏩",
        amenities: ["Wi-Fi", "AC", "Parking"]
    },
    {
        id: 12,
        name: "Grand Imperial Hotel",
        city: "Kochi",
        price: 5000,
        stars: 5,
        score: 9.3,
        roomsAvailable: 3,
        image: "🏨",
        amenities: ["Wi-Fi", "Pool", "AC", "Breakfast", "Free Cancellation", "Parking"]
    }
];

// APPLICATION STATE

let selectedHotel = null;
let searchData = null;
let currentView = "home";

let bookings = JSON.parse(
    localStorage.getItem("stayeaseBookings") || "[]"
);

// DEMO GST RATE (adjustable for project demonstration)
const GST_RATE = 0.05;

// DATE HELPERS

function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function calculateNights(checkin, checkout) {
    const start = new Date(checkin + "T00:00:00");
    const end = new Date(checkout + "T00:00:00");

    return Math.round(
        (end - start) / (1000 * 60 * 60 * 24)
    );
}

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN");
}

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

// SET MINIMUM DATE

document.getElementById("checkin").min = getToday();
document.getElementById("checkout").min = getToday();

document.getElementById("checkin").addEventListener("change", function () {
    const nextDay = new Date(this.value + "T00:00:00");
    nextDay.setDate(nextDay.getDate() + 1);

    const minimumCheckout = [
        nextDay.getFullYear(),
        String(nextDay.getMonth() + 1).padStart(2, "0"),
        String(nextDay.getDate()).padStart(2, "0")
    ].join("-");

    document.getElementById("checkout").min = minimumCheckout;

    if (document.getElementById("checkout").value <= this.value) {
        document.getElementById("checkout").value = "";
    }
});

// SEARCH HOTELS

document.getElementById("search-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const destination = document.getElementById("destination").value.trim();
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const adults = Number(document.getElementById("adults").value);
    const rooms = Number(document.getElementById("rooms").value);

    if (!destination || !checkin || !checkout) {
        alert("Please fill in all search details.");
        return;
    }

    if (new Date(checkin + "T00:00:00") < new Date(getToday() + "T00:00:00")) {
        alert("Check-in date cannot be in the past.");
        return;
    }

    if (checkout <= checkin) {
        alert("Check-out must be after check-in.");
        return;
    }

    if (!Number.isInteger(adults) || adults < 1 || adults > 10 ||
        !Number.isInteger(rooms) || rooms < 1 || rooms > 5) {
        alert("Please enter valid adult and room numbers.");
        return;
    }

    searchData = {
        destination,
        checkin,
        checkout,
        adults,
        rooms
    };

    currentView = "home";
    document.getElementById("home-view").classList.remove("hidden");
    document.getElementById("bookings-view").classList.add("hidden");

    renderHotels();
});

// ROOM AVAILABILITY

function getAvailableRooms(hotel, checkin, checkout) {
    const overlappingBookings = bookings.filter(booking => {
        return booking.hotelId === hotel.id &&
            booking.status === "Confirmed" &&
            checkin < booking.checkout &&
            checkout > booking.checkin;
    });

    const bookedRooms = overlappingBookings.reduce(
        (total, booking) => total + booking.rooms,
        0
    );

    return Math.max(0, hotel.roomsAvailable - bookedRooms);
}

// FILTER HOTELS

function getFilteredHotels() {
    if (!searchData) return [];

    let filtered = hotels.filter(hotel => {
        return hotel.city.toLowerCase().includes(
            searchData.destination.toLowerCase()
        );
    });

    const maxPrice = Number(document.getElementById("max-price").value);

    filtered = filtered.filter(hotel => hotel.price <= maxPrice);

    const selectedStars = Array.from(
        document.querySelectorAll(".star-filter:checked")
    ).map(input => Number(input.value));

    if (selectedStars.length > 0) {
        filtered = filtered.filter(hotel =>
            selectedStars.includes(hotel.stars)
        );
    }

    const minScore = Number(
        document.querySelector('input[name="score"]:checked').value
    );

    filtered = filtered.filter(hotel => hotel.score >= minScore);

    const selectedAmenities = Array.from(
        document.querySelectorAll(".amenity-filter:checked")
    ).map(input => input.value);

    filtered = filtered.filter(hotel =>
        selectedAmenities.every(amenity =>
            hotel.amenities.includes(amenity)
        )
    );

    filtered = filtered.filter(hotel =>
        getAvailableRooms(
            hotel,
            searchData.checkin,
            searchData.checkout
        ) >= searchData.rooms
    );

    const sortBy = document.getElementById("sort-by").value;

    if (sortBy === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
        filtered.sort((a, b) => b.score - a.score);
    }

    return filtered;
}

// DISPLAY HOTELS

function renderHotels() {
    if (!searchData) return;

    const list = document.getElementById("hotel-list");
    const results = getFilteredHotels();

    document.getElementById("hotel-count").textContent =
        results.length + " hotels found";

    document.getElementById("result-message").textContent =
        "Hotels in " + searchData.destination +
        " | " + formatDate(searchData.checkin) +
        " to " + formatDate(searchData.checkout);

    list.innerHTML = "";

    if (results.length === 0) {
        list.innerHTML = `
            <div class="empty-message">
                <h3>No hotels found!</h3>
                <p>Try changing your destination or filters.</p>
            </div>
        `;
        return;
    }

    results.forEach(hotel => {
        const card = document.createElement("article");
        card.className = "hotel-card";

        card.innerHTML = `
            <div class="hotel-image">${hotel.image}</div>

            <div class="hotel-info">
                <h3>${hotel.name}</h3>

                <p class="location">📍 ${hotel.city}</p>

                <div class="stars">
                    ${"★".repeat(hotel.stars)}
                    ${"☆".repeat(5 - hotel.stars)}
                </div>

                <p class="score">
                    Guest Score: ${hotel.score}/10
                </p>

                <div class="amenities">
                    ${hotel.amenities.map(item =>
                        `<span class="amenity-tag">${item}</span>`
                    ).join("")}
                </div>

                <div class="hotel-bottom">
                    <div class="hotel-price">
                        ${money(hotel.price)}
                        <small>per room / night</small>
                    </div>

                    <button type="button" data-hotel-id="${hotel.id}">
                        View Details
                    </button>
                </div>
            </div>
        `;

        list.appendChild(card);
    });
}

// OPEN HOTEL DETAILS

document.getElementById("hotel-list").addEventListener("click", function (event) {
    const button = event.target.closest("[data-hotel-id]");

    if (!button) return;

    const hotelId = Number(button.dataset.hotelId);

    openHotelDetails(hotelId);
});

function openHotelDetails(hotelId) {
    selectedHotel = hotels.find(hotel => hotel.id === hotelId);

    if (!selectedHotel || !searchData) return;

    const nights = calculateNights(
        searchData.checkin,
        searchData.checkout
    );

    const available = getAvailableRooms(
        selectedHotel,
        searchData.checkin,
        searchData.checkout
    );

    document.getElementById("hotel-details").innerHTML = `
        <div class="hotel-image">${selectedHotel.image}</div>

        <h2 class="detail-heading">${selectedHotel.name}</h2>

        <p>📍 ${selectedHotel.city}</p>
        <p class="stars">${"★".repeat(selectedHotel.stars)}</p>
        <p>Guest Score: ${selectedHotel.score}/10</p>

        <h3 class="detail-heading">Hotel Amenities</h3>

        <div class="amenities">
            ${selectedHotel.amenities.map(item =>
                `<span class="amenity-tag">${item}</span>`
            ).join("")}
        </div>

        <p>Available rooms: ${available}</p>

        <form id="booking-form" class="booking-form">

            <label>
                Check-in Date
                <input type="date" id="booking-checkin"
                       value="${searchData.checkin}"
                       min="${getToday()}" required>
            </label>

            <label>
                Check-out Date
                <input type="date" id="booking-checkout"
                       value="${searchData.checkout}"
                       min="${searchData.checkin}" required>
            </label>

            <label>
                Number of Adults
                <input type="number" id="booking-adults"
                       min="1" max="10"
                       value="${searchData.adults}" required>
            </label>

            <label>
                Number of Rooms
                <input type="number" id="booking-rooms"
                       min="1" max="5"
                       value="${searchData.rooms}" required>
            </label>

            <label>
                Guest Name
                <input type="text" id="guest-name"
                       placeholder="Enter your full name"
                       maxlength="60" required>
            </label>

            <label>
                Email Address
                <input type="email" id="guest-email"
                       placeholder="Enter your email" required>
            </label>

            <div id="price-preview" class="price-summary"></div>

            <button type="submit" class="primary-btn">
                Confirm Booking
            </button>

        </form>
    `;

    document.getElementById("hotel-modal").classList.remove("hidden");

    const bookingForm = document.getElementById("booking-form");

    bookingForm.addEventListener("input", updatePricePreview);

    bookingForm.addEventListener("submit", confirmBooking);

    updatePricePreview();
}

// PRICE CALCULATION

function getBookingPrice(hotel, nights, rooms) {
    const subtotal = hotel.price * nights * rooms;
    const gst = subtotal * GST_RATE;

    return {
        subtotal,
        gst,
        total: subtotal + gst
    };
}

function updatePricePreview() {
    if (!selectedHotel) return;

    const checkin = document.getElementById("booking-checkin").value;
    const checkout = document.getElementById("booking-checkout").value;
    const rooms = Number(document.getElementById("booking-rooms").value);

    const preview = document.getElementById("price-preview");

    if (!checkin || !checkout || checkout <= checkin ||
        !Number.isInteger(rooms) || rooms < 1 || rooms > 5) {
        preview.innerHTML = "Enter valid dates and room details.";
        return;
    }

    const nights = calculateNights(checkin, checkout);
    const price = getBookingPrice(selectedHotel, nights, rooms);

    preview.innerHTML = `
        <h3>Price Summary</h3>

        <div class="price-row">
            <span>Room Price (${nights} nights × ${rooms} rooms)</span>
            <span>${money(price.subtotal)}</span>
        </div>

        <div class="price-row">
            <span>Demo GST (5%)</span>
            <span>${money(price.gst)}</span>
        </div>

        <div class="price-row total-price">
            <span>Total Amount</span>
            <span>${money(price.total)}</span>
        </div>
    `;
}

// CONFIRM BOOKING

function confirmBooking(event) {
    event.preventDefault();

    const checkin = document.getElementById("booking-checkin").value;
    const checkout = document.getElementById("booking-checkout").value;
    const adults = Number(document.getElementById("booking-adults").value);
    const rooms = Number(document.getElementById("booking-rooms").value);
    const name = document.getElementById("guest-name").value.trim();
    const email = document.getElementById("guest-email").value.trim();

    if (!checkin || !checkout || checkout <= checkin ||
        checkin < getToday()) {
        alert("Please enter valid booking dates.");
        return;
    }

    if (!Number.isInteger(adults) || adults < 1 || adults > 10 ||
        !Number.isInteger(rooms) || rooms < 1 || rooms > 5) {
        alert("Please enter valid guest and room numbers.");
        return;
    }

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid name and email address.");
        return;
    }

    const available = getAvailableRooms(
        selectedHotel,
        checkin,
        checkout
    );

    if (rooms > available) {
        alert("Sorry! Only " + available + " rooms are available for these dates.");
        return;
    }

    const nights = calculateNights(checkin, checkout);
    const price = getBookingPrice(selectedHotel, nights, rooms);

    const booking = {
        bookingId: "SE" + Date.now(),
        hotelId: selectedHotel.id,
        hotelName: selectedHotel.name,
        city: selectedHotel.city,
        guestName: name,
        email: email,
        checkin: checkin,
        checkout: checkout,
        adults: adults,
        rooms: rooms,
        nights: nights,
        subtotal: price.subtotal,
        gst: price.gst,
        total: price.total,
        status: "Confirmed",
        bookedOn: new Date().toISOString()
    };

    bookings.push(booking);

    saveBookings();

    showConfirmation(booking);
}

// SAVE BOOKINGS

function saveBookings() {
    localStorage.setItem(
        "stayeaseBookings",
        JSON.stringify(bookings)
    );
}

// BOOKING CONFIRMATION

function showConfirmation(booking) {
    document.getElementById("hotel-details").innerHTML = `
        <div style="text-align:center;padding:20px 0">

            <h1 style="color:#198754">✓</h1>

            <h2 class="detail-heading">
                Booking Confirmed!
            </h2>

            <p>Your hotel reservation has been successfully created.</p>

            <div class="price-summary" style="text-align:left">

                <h3>Booking Details</h3>

                <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
                <p><strong>Guest:</strong> ${booking.guestName}</p>
                <p><strong>Hotel:</strong> ${booking.hotelName}</p>
                <p><strong>Destination:</strong> ${booking.city}</p>
                <p><strong>Check-in:</strong> ${formatDate(booking.checkin)}</p>
                <p><strong>Check-out:</strong> ${formatDate(booking.checkout)}</p>
                <p><strong>Rooms:</strong> ${booking.rooms}</p>
                <p><strong>Adults:</strong> ${booking.adults}</p>
                <p><strong>Total:</strong> ${money(booking.total)}</p>
                <p class="confirmation">Status: Confirmed</p>

            </div>

            <button class="primary-btn" id="confirmation-bookings">
                View My Bookings
            </button>

        </div>
    `;

    document.getElementById("confirmation-bookings")
        .addEventListener("click", function () {
            closeModal();
            showBookings();
        });

    renderHotels();
}

// MY BOOKINGS

function showBookings() {
    currentView = "bookings";

    document.getElementById("home-view").classList.add("hidden");
    document.getElementById("bookings-view").classList.remove("hidden");

    const list = document.getElementById("booking-list");

    list.innerHTML = "";

    if (bookings.length === 0) {
        list.innerHTML = `
            <div class="empty-message">
                <h3>No bookings yet!</h3>
                <p>Your hotel bookings will appear here.</p>
            </div>
        `;
        return;
    }

    bookings.slice().reverse().forEach(booking => {
        const card = document.createElement("article");

        card.className = "booking-card";

        card.innerHTML = `
            <h3>${booking.hotelName}</h3>

            <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
            <p><strong>Guest:</strong> ${booking.guestName}</p>
            <p><strong>Destination:</strong> ${booking.city}</p>
            <p><strong>Check-in:</strong> ${formatDate(booking.checkin)}</p>
            <p><strong>Check-out:</strong> ${formatDate(booking.checkout)}</p>
            <p><strong>Rooms:</strong> ${booking.rooms}</p>
            <p><strong>Total Amount:</strong> ${money(booking.total)}</p>

            <p class="${booking.status === "Confirmed" ? "confirmation" : ""}">
                Status: ${booking.status}
            </p>

            ${booking.status === "Confirmed" ? `
                <button class="danger-btn"
                        data-cancel-id="${booking.bookingId}">
                    Cancel Booking
                </button>
            ` : ""}
        `;

        list.appendChild(card);
    });
}

// CANCEL BOOKING

document.getElementById("booking-list").addEventListener("click", function (event) {
    const button = event.target.closest("[data-cancel-id]");

    if (!button) return;

    const bookingId = button.dataset.cancelId;

    const confirmed = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    const booking = bookings.find(item =>
        item.bookingId === bookingId
    );

    if (booking) {
        booking.status = "Cancelled";
        saveBookings();
        showBookings();
        renderHotels();

        alert("Booking cancelled successfully.");
    }
});

// CLEAR FILTERS

document.getElementById("clear-filters").addEventListener("click", function () {
    document.getElementById("max-price").value = 10000;
    document.getElementById("price-value").textContent = "10000";

    document.querySelectorAll(".star-filter").forEach(input => {
        input.checked = false;
    });

    document.querySelectorAll(".amenity-filter").forEach(input => {
        input.checked = false;
    });

    document.querySelector('input[name="score"][value="0"]').checked = true;

    document.getElementById("sort-by").value = "recommended";

    renderHotels();
});

// FILTER EVENT LISTENERS

document.getElementById("max-price").addEventListener("input", function () {
    document.getElementById("price-value").textContent = this.value;
    renderHotels();
});

document.querySelectorAll(".star-filter, .amenity-filter").forEach(input => {
    input.addEventListener("change", renderHotels);
});

document.querySelectorAll('input[name="score"]').forEach(input => {
    input.addEventListener("change", renderHotels);
});

document.getElementById("sort-by").addEventListener("change", renderHotels);

// NAVIGATION

function showHome() {
    currentView = "home";

    document.getElementById("home-view").classList.remove("hidden");
    document.getElementById("bookings-view").classList.add("hidden");
}

document.getElementById("close-modal").addEventListener("click", closeModal);

function closeModal() {
    document.getElementById("hotel-modal").classList.add("hidden");
}

document.getElementById("hotel-modal").addEventListener("click", function (event) {
    if (event.target === this) {
        closeModal();
    }
});

// INITIAL APPLICATION

showHome();
