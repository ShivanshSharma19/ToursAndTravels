// Navigation icon highlight effect & event
document.querySelectorAll('.nav-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        document.querySelectorAll('.nav-icon').forEach(el => el.classList.remove('active'));
        this.classList.add('active');
        // Visual feedback effect
        this.style.transform = 'scale(0.97)';
        setTimeout(() => { this.style.transform = ''; }, 180);
        // Optionally: navigation logic here
        e.preventDefault();
        // Show relevant offer block if icon is for Flights, Hotels, Packages
        const name = this.getAttribute('data-name');
        if (name === 'Flights') {
            document.getElementById('flight-offers').style.display = 'block';
            document.getElementById('hotel-offers').style.display = 'none';
            // Hide cab offers, show packages if needed
            document.getElementById('cab-offers').style.display = 'none';
        } else if (name === 'Hotels') {
            document.getElementById('flight-offers').style.display = 'none';
            document.getElementById('hotel-offers').style.display = 'block';
            document.getElementById('cab-offers').style.display = 'none';
        } else if (name === 'Packages') {
            document.getElementById('flight-offers').style.display = 'none';
            document.getElementById('hotel-offers').style.display = 'none';
            document.getElementById('cab-offers').style.display = 'none';
            // You can add a new block for packages if needed
        } else {
            document.getElementById('flight-offers').style.display = 'block';
            document.getElementById('hotel-offers').style.display = 'block';
            document.getElementById('cab-offers').style.display = 'none';
        }
    });
    icon.addEventListener('mouseenter', function() {
        this.style.background = '#e4f9ee';
    });
    icon.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) this.style.background = 'transparent';
    });
});

// Search tabs switching
document.querySelectorAll('.tab-container .tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.tab-container .tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        // Visual feedback for tab
        this.style.transform = 'scale(0.97)';
        setTimeout(() => { this.style.transform = ''; }, 120);
    });
});

// Offers tab highlight (visual only)
document.querySelectorAll('.offers-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.offers-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// Prevent real form submission
document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const travellers = document.getElementById("travellers").value;
    alert('Searching flights for ' + travellers + ' traveller(s)');
});

// Make button have visual effect
const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('mousedown', function() {
    this.style.transform = 'scale(0.97)';
});
searchBtn.addEventListener('mouseup', function() {
    this.style.transform = '';
});
searchBtn.addEventListener('mouseleave', function() {
    this.style.transform = '';
});
searchBtn.addEventListener('click', function() {
    // Extra click event for demo
    alert('Search button clicked!');
});

// Customer Service Dropdown
const custService = document.getElementById("customer-service-link");
const dropdown = document.getElementById("contact-dropdown");
custService.addEventListener('click', function(e){
    e.preventDefault();
    dropdown.classList.toggle('active');
});
// Close dropdown on outside click
document.addEventListener('click', function(e){
    if (!e.target.closest('.customer-service')) {
        dropdown.classList.remove('active');
    }
});

// ---- Dynamic Offers Data ----
const offersData = {
    "Best Offers": [
        {
            title: "Mega Sale",
            code: "MEGA50",
            desc: "Flat 50% off on flights and hotels",
            bgClass: "first-flight"
        },
        {
            title: "Luxury Stay",
            code: "LUX25",
            desc: "25% off on premium hotels",
            bgClass: "festive-offer"
        },
        {
            title: "Cab Bonanza",
            code: "CAB10",
            desc: "10% off on all cab rides",
            bgClass: "indigo-offer"
        }
    ],
    "Flight Offers": [
        {
            title: "Welcome Offer on First Flight",
            code: "FIRSTFLY",
            desc: "Sign Up & Get Discount on Your First Flight Booking",
            bgClass: "first-flight"
        },
        {
            title: "Festival Discount FESTIVE",
            code: "FESTIVE",
            desc: "Save upto 60% on Flights and Hotels",
            bgClass: "festive-offer"
        },
        {
            title: "Super Saver Fare by IndiGo",
            code: "",
            desc: "Book Low Cost Flights with IndiGo",
            bgClass: "indigo-offer"
        }
    ],
    "Hotel Offers": [
        {
            title: "Flat 25% Off",
            code: "HOTEL25",
            desc: "Save 25% on select hotels",
            bgClass: "first-flight"
        },
        {
            title: "Book 2 Nights, Get 1 Free",
            code: "STAYFREE",
            desc: "Special deal for long stays",
            bgClass: "festive-offer"
        },
        {
            title: "Luxury Suites Discount",
            code: "LUX30",
            desc: "30% off on luxury suites",
            bgClass: "indigo-offer"
        }
    ],
    "Cabs Offers": [
        {
            title: "10% Off for New Users",
            code: "CABNEW",
            desc: "Valid for first-time cab bookings",
            bgClass: "first-flight"
        },
        {
            title: "Night Booking Extra Discount",
            code: "NIGHT15",
            desc: "Extra 15% off on night bookings",
            bgClass: "festive-offer"
        },
        {
            title: "Weekend Special",
            code: "WEEKEND20",
            desc: "20% off on weekend rides",
            bgClass: "indigo-offer"
        }
    ]
};

// ---- Function to render offers ----
function renderOffers(category) {
    const container = document.querySelector('.offers-cards');
    container.innerHTML = "";
    offersData[category].forEach(offer => {
        container.innerHTML += `
            <div class="offer-card ${offer.bgClass}">
                <div class="offer-title">${offer.title}</div>
                ${offer.code ? `<button class="promo-code">Use Code: ${offer.code}</button>` : ""}
                <div class="offer-desc">${offer.desc}</div>
            </div>
        `;
    });
}

// ---- Event listeners for tabs ----
document.querySelectorAll('.offers-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.offers-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        renderOffers(this.innerText);
    });
});

// ---- Initialize with Flight Offers on page load ----
renderOffers("Flight Offers");

