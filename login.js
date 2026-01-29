function login() {
  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("token", data.token);

    if (data.role === "admin") {
      window.location = "adminDashboard.html";
    } else {
      window.location = "dashboard.html";
    }
  });
}
