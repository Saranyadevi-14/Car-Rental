const carsBtn = document.getElementById("carsBtn");
const carsDropdown = document.getElementById("carsDropdown");

carsBtn.addEventListener("click",function(e) {
    e.preventDefault();
    carsDropdown.classList.toggle("show");
});
document.addEventListener("click",function (e) {
    if (!carsBtn.contains(e.target) && !carsDropdown.contains(e.target)) {
        carsDropdown.classList.remove("show");
    }
})


  // Car Data Array
    const cars = [
      {
        brand: "MAHINDRA",
        image: "images/hero1.png",
        bgClass: "mahindra",
        gearbox: "Manual",
        power: "Petrol",
        seating: "5 Adults"
      },
      {
        brand: "TATA",
        image: "images/hero2.png",
        bgClass: "tata",
        gearbox: "Manual",
        power: "Petrol",
        seating: "5 Adults"
      },
      {
        brand: "MG",
        image: "images/hero3.png",
        bgClass: "mg",
        gearbox: "Manual",
        power: "Petrol",
        seating: "5 Adults"
      },
      {
        brand: "SKODA",
        image: "images/hero4.png",
        bgClass: "skoda",
        gearbox: "Manual",
        power: "Petrol",
        seating: "5 Adults"
      },
      {
        brand: "MARUTI",
        image: "images/hero6.png",
        bgClass: "maruti",
        gearbox: "Manual",
        power: "Petrol",
        seating: "5 Adults"
      },
    ];

    let currentIndex = 0;

    const brandEl = document.getElementById("car-brand");
    const imageEl = document.getElementById("car-image");
    const gearboxEl = document.getElementById("gearbox");
    const powerEl = document.getElementById("power");
    const seatingEl = document.getElementById("seating");
    const container = document.querySelector(".car-container");

    function updateCar() {
      const car = cars[currentIndex];
      brandEl.textContent = car.brand;
      imageEl.src = car.image;
      gearboxEl.textContent = car.gearbox;
      powerEl.textContent = car.power;
      seatingEl.textContent = car.seating;
      container.className = `car-container ${car.bgClass}`;
    }

    document.getElementById("next-btn").addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % cars.length;
      updateCar();
    });

    document.getElementById("prev-btn").addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + cars.length) % cars.length;
      updateCar();
    });

    // Initialize First Car
    updateCar();

function flipCard(card) {
      card.classList.toggle('flipped');
    }