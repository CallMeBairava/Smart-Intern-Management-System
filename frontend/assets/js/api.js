const BASE_URL = "http://127.0.0.1:5000";

async function apiRequest(endpoint, method="GET", body=null) {
    const token = localStorage.getItem("token");

    const response = await fetch(BASE_URL + endpoint, {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: body ? JSON.stringify(body) : null
    });

    return response.json();
}