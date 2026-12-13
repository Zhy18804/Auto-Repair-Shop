import { motorcyclesInitial, initializeData} from "./initialData.js"
import {saveMotorcycles, getMotorcycles } from "./dataFunc.js"

function displayMotorcycles(motorcycles) {
    const pending = document.getElementById("servicePending");
    const booked = document.getElementById("serviceBooked");
    const completed = document.getElementById("serviceCompleted");

    pending.innerHTML = "";
    booked.innerHTML = "";
    completed.innerHTML = "";

    motorcycles.forEach(function(motor) {
        let i = motorcycles.indexOf(motor);
        let card = `
            <div class="motorCard" data-index="${i}">            
                <div class="motorHeader">
                <p><strong>${motor.model}</strong></p>
                <p class="paymentStatus ${motor.serviceStat.toLowerCase()}">
                    ${motor.serviceStat}
                </p>
            </div>

            <hr>
            <p>Customer: ${motor.customer}</p>
            <p>Contact: ${motor.contact}</p>
            <p>Plate: ${motor.plate}</p>
            <p>Service: ${motor.service}</p>
            <p>Price: RM${motor.servicePrice}</p>
            <p>Payment Status: ${motor.paymentStat}</p>

            <button class="del">Delete</button>
        </div>`;

        if (motor.serviceStat === "Pending") {
            pending.innerHTML += card;
        }
        else if (motor.serviceStat === "Booked") {
            booked.innerHTML += card;
        }
        else if (motor.serviceStat === "Completed") {
            completed.innerHTML += card;
        }
    });

}

function searchMotorcycles(searchText = "") {
    let motorcycles = getMotorcycles();
    let filteredMotorcycles = [];

    for (let i = 0; i < motorcycles.length; i++) {
        if (motorcycles[i].model.toLowerCase().search(searchText.toLowerCase()) !== -1 ||
            motorcycles[i].plate.toLowerCase().search(searchText.toLowerCase()) !== -1) {
            filteredMotorcycles.push(motorcycles[i]);
        }
    }

    displayMotorcycles(filteredMotorcycles);
    attachDeleteListeners();
}

function attachDeleteListeners() {
    document.querySelectorAll(".del").forEach(button => {
        button.addEventListener("click", function() {

            let motorcycles = getMotorcycles();  
            let index = this.parentElement.dataset.index;
            
            motorcycles.splice(index, 1);
            
            saveMotorcycles(motorcycles)
            searchMotorcycles();
        });
    });
}    

initializeData();

const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearSearch");

searchInput.addEventListener("input", function() {
    searchMotorcycles(searchInput.value.toLowerCase());
});

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    searchMotorcycles();
});

displayMotorcycles(getMotorcycles());
attachDeleteListeners();