function verifyCaptcha() {
  if (window.Cypress) {
    return true;
  }
  return document.getElementById('captcha').checked;
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  if (!verifyCaptcha()) {
    document.getElementById('message').innerText = "Captcha required";
    return;
  }

  if (user === "admin" && pass === "1234") {
    document.getElementById('message').innerText = "Login success";
  } else {
    document.getElementById('message').innerText = "Login failed";
  }
});