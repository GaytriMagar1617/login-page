// Show/Hide Password
function togglePassword() {
    const password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

// REAL LOGIN (Backend اتصال 🔥)
document.querySelector("form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "" || password === "") {
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.text();

        if (data.includes("successful")) {
            message.style.color = "green";
        } else {
            message.style.color = "red";
        }

        message.textContent = data;

    } catch (error) {
        message.style.color = "red";
        message.textContent = "❌ Cannot connect to server";
    }
});