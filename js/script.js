//Sample Vehicle Array (6 Cars)
const vehicles = [
  {
    id: 1,
    make: "Toyota",
    model: "Camry XSE",
    year: 2023,
    price: 45000000,
    type: "Sedan",
    transmission: "Automatic",
    availability: "In Stock",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80",
    description: "Sport-tuned midsize sedan featuring leather interior, panoramic sunroof, and fuel-efficient 2.5L engine."
  },
  {
    id: 2,
    make: "Lexus",
    model: "RX 350 F-Sport",
    year: 2024,
    price: 65000000,
    type: "SUV",
    transmission: "Automatic",
    availability: "In Stock",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80",
    description: "Luxury crossover SUV combining bold F-Sport styling, premium audio, and all-wheel drive comfort."
  },
  {
    id: 3,
    make: "BMW",
    model: "3 Series 330i",
    year: 2022,
    price: 60000000,
    type: "Sedan",
    transmission: "Automatic",
    availability: "In Stock",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
    description: "Executive sports sedan delivering sharp handling, turbocharged performance, and digital cockpit display."
  },
  {
    id: 4,
    make: "Mercedes-Benz",
    model: "GLE 450",
    year: 2023,
    price: 82000000,
    type: "SUV",
    transmission: "Automatic",
    availability: "Limited Stock",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    description: "Spacious midsize luxury SUV with voice assistant, 360-degree camera system, and refined cabin finishes."
  },
  {
    id: 5,
    make: "Ford",
    model: "Mustang GT",
    year: 2021,
    price: 52000000,
    type: "Coupe",
    transmission: "Manual",
    availability: "In Stock",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80",
    description: "Classic 5.0L V8 performance coupe with 6-speed manual gearbox and active valve exhaust."
  },
  {
    id: 6,
    make: "Honda",
    model: "Accord Touring",
    year: 2022,
    price: 38000000,
    type: "Sedan",
    transmission: "Automatic",
    availability: "In Stock",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80",
    description: "Reliable and spacious executive sedan equipped with wireless Apple CarPlay and Honda Sensing safety suite."
  }
];

// Saved Favourites from localStorage
let favourites = JSON.parse(localStorage.getItem("autodrive_favs")) || [];
let showFavouritesOnly = false;

// Get HTML Elements
const vehicleGrid = document.getElementById("vehicle-grid");
const noResultsMsg = document.getElementById("no-results");
const searchInput = document.getElementById("search-input");
const typeFilter = document.getElementById("type-filter");
const transmissionFilter = document.getElementById("transmission-filter");
const sortSelect = document.getElementById("sort-select");
const favFilterBtn = document.getElementById("fav-filter-btn");
const favCountSpan = document.getElementById("fav-count");

const vehicleModal = document.getElementById("vehicle-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

const selectedVehicleDropdown = document.getElementById("selected-vehicle");
const enquiryForm = document.getElementById("enquiry-form");
const formFeedback = document.getElementById("form-feedback");

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

// Format price with Naira sign and commas
function formatPrice(amount) {
  return "₦" + amount.toLocaleString();
}

// Display Vehicle Cards on the Page
function displayVehicles(carList) {
  vehicleGrid.innerHTML = "";

  if (carList.length === 0) {
    noResultsMsg.classList.remove("hidden");
    return;
  }

  noResultsMsg.classList.add("hidden");

  carList.forEach(function (car) {
    const isSaved = favourites.includes(car.id);
    const heartIcon = isSaved ? "&#9829;" : "&#9825;";
    const savedClass = isSaved ? "saved" : "";
    const fullCarName = car.year + " " + car.make + " " + car.model;

    vehicleGrid.innerHTML += `
      <article class="vehicle-card">
        <div class="card-img-wrap">
          <img src="${car.image}" alt="${fullCarName}">
          <span class="badge-status">${car.availability}</span>
          <button class="fav-btn ${savedClass}" onclick="toggleFavourite(${car.id})">${heartIcon}</button>
        </div>
        <div class="card-body">
          <h3 class="card-title">${fullCarName}</h3>
          <p class="card-price">${formatPrice(car.price)}</p>
          <div class="card-specs">
            <span>${car.type}</span>
            <span>${car.transmission}</span>
            <span>${car.year}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-primary" onclick="openModal(${car.id})">View Details</button>
            <button type="button" class="btn-secondary" onclick="goToEnquiry('${fullCarName}')">Enquire</button>
          </div>
        </div>
      </article>
    `;
  });
}

// Fill the Enquiry Form Dropdown with Vehicle Names
function fillVehicleDropdown() {
  vehicles.forEach(function (car) {
    const fullCarName = car.year + " " + car.make + " " + car.model;
    selectedVehicleDropdown.innerHTML += `<option value="${fullCarName}">${fullCarName}</option>`;
  });
}

//  Search, Filter, and Sort Cars
function updateVehicleList() {
  const searchText = searchInput.value.toLowerCase();
  const chosenType = typeFilter.value;
  const chosenTransmission = transmissionFilter.value;
  const sortChoice = sortSelect.value;

  // Filter vehicles
  let filteredCars = vehicles.filter(function (car) {
    const matchesSearch =
      car.make.toLowerCase().includes(searchText) ||
      car.model.toLowerCase().includes(searchText) ||
      car.description.toLowerCase().includes(searchText);

    const matchesType = chosenType === "all" || car.type === chosenType;
    const matchesTrans = chosenTransmission === "all" || car.transmission === chosenTransmission;
    const matchesFav = !showFavouritesOnly || favourites.includes(car.id);

    return matchesSearch && matchesType && matchesTrans && matchesFav;
  });

  // Sort vehicles
  if (sortChoice === "price-asc") {
    filteredCars.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortChoice === "price-desc") {
    filteredCars.sort(function (a, b) {
      return b.price - a.price;
    });
  } else if (sortChoice === "year-desc") {
    filteredCars.sort(function (a, b) {
      return b.year - a.year;
    });
  }

  displayVehicles(filteredCars);
}

// Save or Remove Favourites
function toggleFavourite(carId) {
  if (favourites.includes(carId)) {
    favourites = favourites.filter(function (id) {
      return id !== carId;
    });
  } else {
    favourites.push(carId);
  }

  localStorage.setItem("autodrive_favs", JSON.stringify(favourites));
  favCountSpan.textContent = favourites.length;
  updateVehicleList();
}

//  Vehicle Details Modal
function openModal(carId) {
  const car = vehicles.find(function (item) {
    return item.id === carId;
  });

  const fullCarName = car.year + " " + car.make + " " + car.model;

  modalBody.innerHTML = `
    <img src="${car.image}" alt="${fullCarName}" class="modal-img">
    <h2>${fullCarName}</h2>
    <p class="card-price">${formatPrice(car.price)}</p>
    <p>${car.description}</p>
    <div class="modal-specs-grid">
      <div><strong>Make:</strong> ${car.make}</div>
      <div><strong>Model:</strong> ${car.model}</div>
      <div><strong>Year:</strong> ${car.year}</div>
      <div><strong>Body Type:</strong> ${car.type}</div>
      <div><strong>Transmission:</strong> ${car.transmission}</div>
      <div><strong>Status:</strong> ${car.availability}</div>
    </div>
    <button type="button" class="btn-primary btn-full" onclick="enquireFromModal('${fullCarName}')">
      Enquire About This Vehicle
    </button>
  `;

  vehicleModal.classList.remove("hidden");
}

function closeModal() {
  vehicleModal.classList.add("hidden");
}

function enquireFromModal(carName) {
  closeModal();
  goToEnquiry(carName);
}

function goToEnquiry(carName) {
  selectedVehicleDropdown.value = carName;
  document.getElementById("contact").scrollIntoView();
}

// Enquiry Form Validation
enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const vehicle = selectedVehicleDropdown.value;
  const message = document.getElementById("message").value.trim();

  // Clear old error messages
  document.getElementById("name-error").textContent = "";
  document.getElementById("email-error").textContent = "";
  document.getElementById("phone-error").textContent = "";
  document.getElementById("vehicle-error").textContent = "";
  document.getElementById("message-error").textContent = "";
  formFeedback.classList.add("hidden");

  let isValid = true;

  if (fullName === "") {
    document.getElementById("name-error").textContent = "Please enter your full name.";
    isValid = false;
  }

  if (email === "" || !email.includes("@") || !email.includes(".")) {
    document.getElementById("email-error").textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (phone.length < 7) {
    document.getElementById("phone-error").textContent = "Please enter a valid phone number.";
    isValid = false;
  }

  if (vehicle === "") {
    document.getElementById("vehicle-error").textContent = "Please select a vehicle.";
    isValid = false;
  }

  if (message.length < 10) {
    document.getElementById("message-error").textContent = "Please enter a message (at least 10 characters).";
    isValid = false;
  }

  if (isValid) {
    formFeedback.textContent = "Thank you, " + fullName + "! Your enquiry for the " + vehicle + " has been submitted (Practice demo only).";
    formFeedback.classList.remove("hidden");
    enquiryForm.reset();
  }
});

// Event Listeners
searchInput.addEventListener("input", updateVehicleList);
typeFilter.addEventListener("change", updateVehicleList);
transmissionFilter.addEventListener("change", updateVehicleList);
sortSelect.addEventListener("change", updateVehicleList);

favFilterBtn.addEventListener("click", function () {
  showFavouritesOnly = !showFavouritesOnly;
  favFilterBtn.classList.toggle("active");
  updateVehicleList();
});

modalClose.addEventListener("click", closeModal);

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("open");
});

// Start the page
fillVehicleDropdown();
favCountSpan.textContent = favourites.length;
displayVehicles(vehicles);