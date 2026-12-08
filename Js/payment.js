import { motorcyclesInitial, initializeData} from "./initialData.js"
import { getMotorcycles, saveMotorcycles } from "./dataFunc.js";

function displayPayments() {
    let motorcycles = getMotorcycles();
    const paymentList = document.getElementById("paymentList");

    paymentList.innerHTML = "";

    motorcycles.forEach(function(motor, i) {
        let card = `
            <div class="paymentCard" data-index="${i}">
                <div class="paymentInfo">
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

            </div>`;
        paymentList.innerHTML += card;
    });
}

function savePaymentChanges() {
    let motorcycles = getMotorcycles();

    document.querySelectorAll(".paymentCard").forEach(function(card) {
        let index = card.dataset.index;
        let status = card.querySelector(".paymentStatus").value;

        motorcycles[index].paymentStat = status;
    });

    saveMotorcycles(motorcycles);
    alert("Payment changes saved successfully!");
}

initializeData();

document.getElementById("savePayments").addEventListener("click", savePaymentChanges);
displayPayments();