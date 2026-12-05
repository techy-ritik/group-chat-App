const registerForm = document.querySelector(".registerForm");

/** registeration form */
//=======================
if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const userObj = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("telephone").value,
        password: document.getElementById("registerPassword").value,
      };

      const newUser = await axios.post("/register", userObj);

      alert("registration successfull..");

      window.location.href = "/login.html";
    } catch (err) {
      console.log(err);
      alert(err.response.data.message);
    }
  });
}

/** login form */
//===============
const loginForm = document.querySelector(".loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const loginUserObj = {
        email: document.getElementById("email").value,
        password: document.getElementById("loginPassword").value,
      };

      const loggedInUser = await axios.post("/login", loginUserObj);
      console.log("response data", loggedInUser.data);

      localStorage.setItem('token',loggedInUser.data.token);
      alert(loggedInUser.data.message);
      
    } catch (err) {
      console.log(err);
      alert(err.response.data.message);
    }
  });
}

const eyeBtn = document.querySelector("#eyeBtn");
eyeBtn.addEventListener("click", () => {
  const passwordInput = document.querySelector(".password");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else if (passwordInput.type === "text") {
    passwordInput.type = "password";
  }
});


