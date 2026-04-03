const API_URL = "http://localhost:5000/api/auth";

// Register
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const message = document.getElementById("message");

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await res.json();
      message.textContent = data.message;

      if (res.ok) {
        message.style.color = "green";
        registerForm.reset();
      } else {
        message.style.color = "red";
      }
    } catch (error) {
      message.textContent = "Error connecting to server.";
      message.style.color = "red";
    }
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const loginMessage = document.getElementById("loginMessage");

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("name", data.name);

        loginMessage.textContent = data.message;
        loginMessage.style.color = "green";

        setTimeout(() => {
          if (data.role === "admin") {
            window.location.href = "admin.html";
          } else if (data.role === "editor") {
            window.location.href = "editor.html";
          } else {
            window.location.href = "viewer.html";
          }
        }, 1000);
      } else {
        loginMessage.textContent = data.message;
        loginMessage.style.color = "red";
      }
    } catch (error) {
      loginMessage.textContent = "Error connecting to server.";
      loginMessage.style.color = "red";
    }
  });
}

// Logout
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");
  window.location.href = "login.html";
}