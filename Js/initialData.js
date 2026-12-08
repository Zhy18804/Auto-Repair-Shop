export const motorcyclesInitial = [
    {
        customer: "John",
        contact: "0123240505",
        model: "Yamaha Y15ZR",
        plate: "ABC1234",
        service: "oil change",
        servicePrice: 350,
        serviceStat: "Pending",
        paymentStat: "Completed"
    },
    {
        customer: "David",
        contact: "0123247474",
        model: "Honda RS150R",
        plate: "XYZ5678",
        service: "tire change",
        servicePrice: 400,
        serviceStat: "Booked",
        paymentStat: "Completed"
    }
];

export const servicesInitial = [
    { 
        name: "Oil Change", 
        price: 35 
    },
    { 
        name: "Brake Inspection", 
        price: 20 
    },
    { 
        name: "Tyre Replacement", 
        price: 80 
    },
    { 
        name: "Engine Repair",
        price: 150 
    }
];

export function initializeData() {
    if (localStorage.getItem("motorcycles") === null) {
        localStorage.setItem("motorcycles", JSON.stringify(motorcyclesInitial));
    }

    if (localStorage.getItem("services") === null) {
        localStorage.setItem("services", JSON.stringify(servicesInitial));
    }
}