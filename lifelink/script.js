const donorForm = document.getElementById("donorForm");

if (donorForm) {
  donorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const donor = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      blood: document.getElementById("bloodGroup").value,
      city: document.getElementById("city").value
    };

    const donors = JSON.parse(localStorage.getItem("lifelinkDonors")) || [];

    donors.push(donor);

    localStorage.setItem("lifelinkDonors", JSON.stringify(donors));

    alert("Registration successful! Your donor details have been saved.");
    donorForm.reset();
  });
}

function searchDonors() {
  const selectedBlood = document.getElementById("searchBlood").value;
  const donors = document.querySelectorAll(".donor-card");

  donors.forEach(function (donor) {
    const donorBlood = donor.getAttribute("data-blood");

    if (selectedBlood === "all" || donorBlood === selectedBlood) {
      donor.style.display = "block";
    } else {
      donor.style.display = "none";
    }
  });
}

function showRegisteredDonors() {
  const donorList = document.getElementById("donorList");

  if (!donorList) return;

  const savedDonors =
    JSON.parse(localStorage.getItem("lifelinkDonors")) || [];

  savedDonors.forEach(function (donor) {
    const donorCard = document.createElement("div");

    donorCard.classList.add("donor-card");
    donorCard.setAttribute("data-blood", donor.blood);

    donorCard.innerHTML = `
      <h3>${donor.name}</h3>
      <p class="blood-group">${donor.blood}</p>
      <p>📍 ${donor.city}</p>
      <p>📞 ${donor.phone}</p>
    `;

    donorList.appendChild(donorCard);
  });
}

showRegisteredDonors();

const emergencyForm = document.getElementById("emergencyForm");

if (emergencyForm) {
  emergencyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Emergency request sent successfully. Nearby donors will be notified.");
    emergencyForm.reset();
  });
}