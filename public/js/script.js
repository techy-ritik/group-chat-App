const registerForm = document.querySelector(".registerForm");
/** user registeration */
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

/** user login */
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

      localStorage.setItem("token", loggedInUser.data.token);
      alert(loggedInUser.data.message);

      window.location.href = "/chat.html";
    } catch (err) {
      console.log(err);
      alert(err.response.data.message);
    }
  });
}

/** show password */
//==================

if (registerForm || loginForm) {
  const eyeBtn = document.querySelector("#eyeBtn");
  eyeBtn.addEventListener("click", () => {
    const passwordInput = document.querySelector(".password");
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
    } else if (passwordInput.type === "text") {
      passwordInput.type = "password";
    }
  });
}

function getToken() {
  return localStorage.getItem("token");
}

//token check
//-------------
if (!(registerForm || loginForm)) {
  if (!getToken()) {
    alert("please login !!");
    window.location.href = "/login.html";
  }
}

/** chat manage */
//================

const chatMsgForm = document.querySelector(".composer");
if (chatMsgForm) {
  const msgInput = document.getElementById("messageInput");
  const chatFormSubmitBtn = document.querySelector("#sendBtn");

  msgInput.addEventListener("input", () => {
    const msgBoxContent = msgInput.value.trim();
    if (msgBoxContent === "") {
      chatFormSubmitBtn.disabled = true;
    } else {
      chatFormSubmitBtn.disabled = false;
    }
    // chatFormSubmitBtn.disabled = msgInput.value.trim() === "";   // this is one liner for above if-else boolean comaprison
  });

  chatMsgForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const newChatObj = {
        sentChat: document.getElementById("messageInput").value,
      };

      console.log(newChatObj);
      const newChat = await axios.post("/chat/add-chat", newChatObj, {
        headers: { Authorization: getToken() },
      });

      console.log(newChat.data.chatMsg);

    } catch (err) {
      console.log(err);
    }
  });

  window.addEventListener('DOMContentLoaded',async()=>{
    console.log("chat page");
    const allChat = await axios.get("/chat/fetch-msgs", {
      headers: { Authorization: getToken() },
    });

    console.log("all chat",allChat.data)
  })


}

/** user logOut */
//================
const logoutBtn = document.querySelector("#logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = "/login.html";
  });
}
