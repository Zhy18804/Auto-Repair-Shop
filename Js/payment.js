import { initializeData } from "./initialData.js";
import { getMotorcycles, saveMotorcycles } from "./dataFunc.js";

function displayPayments() {
    let motorcycles = getMotorcycles();
    const paymentList = document.getElementById("paymentList");

    paymentList.innerHTML = "";

    motorcycles.forEach(function(motor, i) {
        let card = `
            <div class="card" data-index="${i}">
                <div class="info">
                    <p><strong>${motor.model}</strong></p>
                    <p>Service: ${motor.service}</p>
                    <p>Price: RM${motor.servicePrice}</p>
                    <p>Contact: ${motor.contact}</p>
                </div>

                <div class="paymentSelect">
                    <label>Payment:</label>
                    <select class="paymentStatus">
                        <option value="Pending" ${motor.paymentStat === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Completed" ${motor.paymentStat === "Completed" ? "selected" : ""}>Completed</option>
                    </select>
                </div>

                <div class="serviceSelect">
                    <label>Service:</label>
                    <select class="serviceStatus">
                        <option value="Booked" ${motor.serviceStat === "Booked" ? "selected" : ""}>Booked</option>
                        <option value="Pending" ${motor.serviceStat === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Completed" ${motor.serviceStat === "Completed" ? "selected" : ""}>Completed</option>
                    </select>
                </div>
            </div>`;

        paymentList.innerHTML += card;
    });
}

function savePaymentChanges() {
    let motorcycles = getMotorcycles();

    document.querySelectorAll(".card").forEach(function(card) {
        let index = card.dataset.index;

        let paymentStatus = card.querySelector(".paymentStatus").value;
        let serviceStatus = card.querySelector(".serviceStatus").value;

        motorcycles[index].paymentStat = paymentStatus;
        motorcycles[index].serviceStat = serviceStatus;
    });

    saveMotorcycles(motorcycles);
    alert("Changes saved successfully!");
}

initializeData();
document.getElementById("save").addEventListener("click", savePaymentChanges);
displayPayments();