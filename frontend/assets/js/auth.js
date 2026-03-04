async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.access_token) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("role", data.role);

        if (data.role === "intern")
            window.location.href = "pages/intern_dashboard.html";
        else if (data.role === "teamlead")
            window.location.href = "pages/teamlead_dashboard.html";
        else if (data.role === "hr")
            window.location.href = "pages/hr_dashboard.html";
        else if (data.role === "ceo")
            window.location.href = "pages/ceo_dashboard.html";
    } else {
        alert("Login Failed");
    }
}