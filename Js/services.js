import { getServices, saveServices } from "./dataFunc.js";
import { initializeData } from "./initialData.js";

initializeData();

let services = getServices();

function displayServices() {
    const serviceList = document.getElementById("serviceList");

    serviceList.innerHTML = "";

    services.forEach(function(service, i) {
        serviceList.innerHTML += 
            `<div class="serviceCard">
                <p>${service.name}</p>
                <p>RM${service.price}</p>
            </div>`;
    });
}

displayServices();