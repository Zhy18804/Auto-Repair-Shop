import { motorcyclesInitial, initializeData} from "./initialData.js"
import { saveMotorcycles, getMotorcycles, getServices } from "./dataFunc.js";

initializeData();

const motorForm = document.getElementById("addMotorForm");
const serviceSelect = document.getElementById("service");
const servicePrice = document.getElementById("servicePrice");
let services = getServices();

services.forEach(function(service) {
    let option = document.createElement("option");

    option.value = service.name;
    option.textContent = service.name;

    serviceSelect.appendChild(option);
});

// submit button
motorForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let newMotor = {
        customer: document.getElementById("customer").value,
        contact: document.getElementById("contact").value,
        model: document.getElementById("model").value,
        plate: document.getElementById("plate").value,
        service: document.getElementById("service").value,
        serviceStat: document.getElementById("serviceStat").value,
        paymentStat: document.getElementById("paymentStat").value
    };

    let motorcycles = getMotorcycles();
    motorcycles.push(newMotor);
    saveMotorcycles(motorcycles);    

    alert("Motorcycle added successfully");

    window.location.href = "index.html";
});