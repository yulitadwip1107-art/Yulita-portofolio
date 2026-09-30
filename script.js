function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {
        localStorage.setItem("login", "true");
        window.location.href = "index.html";
    } else {
        document.getElementById("error").textContent =
            "Username atau password salah!";
    }
}

function logout() {
    localStorage.removeItem("login");
    window.location.href = "login.html";
}

function logout(){
    localStorage.removeItem("login");
    alert("Berhasil logout");
    window.location.href="login.html";
}