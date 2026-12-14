export const motorcyclesInitial = [
    {
        customer: "Charlie",
        contact: "0168901234",
        model: "KTM Duke 200",
        plate: "JJS7890",
        service: "Engine Repair",
        servicePrice: 250,
        serviceStat: "Booked",
        paymentStat: "Pending"
    },
    {
        customer: "John",
        contact: "0123240505",
        model: "Yamaha Y15ZR",
        plate: "ABC1234",
        service: "Oil Change",
        servicePrice: 35,
        serviceStat: "Pending",
        paymentStat: "Completed"
    },
    {
        customer: "David",
        contact: "0123247474",
        model: "Honda RS150R",
        plate: "XYZ5678",
        service: "Tyre Replacement",
        servicePrice: 80,
        serviceStat: "Booked",
        paymentStat: "Completed"
    },
    {
        customer: "Michael",
        contact: "0167823456",
        model: "Yamaha LC135",
        plate: "JQK2345",
        service: "Brake Inspection",
        servicePrice: 20,
        serviceStat: "Completed",
        paymentStat: "Completed"
    },
    {
        customer: "Daniel",
        contact: "0174567890",
        model: "Honda Wave 125",
        plate: "JWR6789",
        service: "Oil Change",
        servicePrice: 35,
        serviceStat: "Completed",
        paymentStat: "Pending"
    },
    {
        customer: "Ryan",
        contact: "0129876543",
        model: "Yamaha NVX 155",
        plate: "JSA3456",
        service: "Engine Repair",
        servicePrice: 150,
        serviceStat: "Pending",
        paymentStat: "Pending"
    },
    {
        customer: "Jason",
        contact: "0192345678",
        model: "Honda Vario 160",
        plate: "JTB7890",
        service: "Tyre Replacement",
        servicePrice: 80,
        serviceStat: "Booked",
        paymentStat: "Pending"
    },
    {
        customer: "Kevin",
        contact: "0187654321",
        model: "Modenas Kriss 110",
        plate: "JVC1234",
        service: "Brake Inspection",
        servicePrice: 20,
        serviceStat: "Completed",
        paymentStat: "Completed"
    },
    {
        customer: "Alex",
        contact: "01123456789",
        model: "Yamaha MT-15",
        plate: "JWD5678",
        service: "Engine Repair",
        servicePrice: 150,
        serviceStat: "Booked",
        paymentStat: "Completed"
    },
    {
        customer: "Andrew",
        contact: "0134567890",
        model: "Kawasaki Ninja 250",
        plate: "JXE9012",
        service: "Oil Change",
        servicePrice: 45,
        serviceStat: "Pending",
        paymentStat: "Pending"
    },
    {
        customer: "Jeremy",
        contact: "0179387493",
        model: "Honda Wave 125",
        plate: "JWR9383",
        service: "Oil Change",
        servicePrice: 35,
        serviceStat: "Completed",
        paymentStat: "Pending"
    },
    {
        customer: "Thomas",
        contact: "0145678901",
        model: "Suzuki Raider R150",
        plate: "JYF3456",
        service: "Tyre Replacement",
        servicePrice: 80,
        serviceStat: "Completed",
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
        price: 25
    },
    {
        name: "Tyre Replacement",
        price: 100
    },
    {
        name: "Engine Repair",
        price: 250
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