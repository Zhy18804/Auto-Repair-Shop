export function getMotorcycles() {
    return JSON.parse(localStorage.getItem("motorcycles")) || [];
}

export function saveMotorcycles(motorcycles) {
    localStorage.setItem("motorcycles", JSON.stringify(motorcycles));
}

export function getServices() {
    return JSON.parse(localStorage.getItem("services")) || [];
}

export function saveServices(services) {
    localStorage.setItem("services", JSON.stringify(services));
}