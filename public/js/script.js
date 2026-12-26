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

  // msg submit form disability control
  //------------------------------------
  msgInput.addEventListener("input", () => {
    const msgBoxContent = msgInput.value.trim();
    if (msgBoxContent === "") {
      chatFormSubmitBtn.disabled = true;
    } else {
      chatFormSubmitBtn.disabled = false;
    }
    // chatFormSubmitBtn.disabled = msgInput.value.trim() === "";   // this is one liner for above if-else boolean comaprison
  });

  /** new msg chat form submit eventListener for long polling*/
  //-------------------------------------------------------------
  // chatMsgForm.addEventListener("submit", async (event) => {
  //   event.preventDefault();
  //   try {
  //     const newChatObj = {
  //       sentChat: document.getElementById("messageInput").value,
  //     };

  //     const newChat = await axios.post("/chat/add-chat", newChatObj, {
  //       headers: { Authorization: getToken() },
  //     });   //  here when api call of post request is made then in backend all response object of different user which is on hold through fetchChat function's get request api call, are sent back with new chat msg and in the promise of this post request api call, we are sending only the success status and not sending any new chat because it'll only appear for the current user who is sending the new chat but through fetchChat, it is holding the request of many users
  //     console.log("post request api call response :- ",newChat.data);

  //     // liveChatDisplay([newChat.data]);

  //     chatMsgForm.reset();
  //   } catch (err) {
  //     console.log(err);
  //   }
  // });

  //--------------------------------------------------------------------

  /** calling fetchChat function for short polling */
  //-------------------------------------------------
  // setInterval(fetchChat, 2000);
  //--------------------------------------------------

  fetchChat();

  /** webSocket implementation */
  //------------------------------
  // const socket = new WebSocket("ws://localhost:4000"); // here we have established connection by calling constructor function "webSocket()" which is available to use in the browser itself

  // chatMsgForm.addEventListener("submit", async (event) => {
  //   try {
  //     event.preventDefault();
  //     const newChatObj = {
  //       sentChat: document.getElementById("messageInput").value.trim(),
  //     };

  //     const newChat = await axios.post("/chat/add-chat", newChatObj, {    // here i'm making this axios api call for saving the chat msg in the database so that it can be recovered later on page refresh and from here the recived promise response msg will getpassed through socket server
  //       headers: { Authorization: getToken() },
  //     });

  //     socket.send(newChat.data.chatMsg); //  we are sending the input chat msg to the webSocket server

  //     chatMsgForm.reset();
  //     chatFormSubmitBtn.disabled = true;

  //   } catch (err) {
  //     console.log(err);
  //     alert(err.response.data.message)
  //   }
  // });

  // socket.onmessage = async (event) => {
  //   //  here it'll recieve msg info in the event from the server on all the user
  //   const message = await event.data.text(); // we are extracting the recieved msg in text string which was in the form of blob data and as we are using .text() which returns a promise so we have to use await to get the resolved text
  //   console.log(message);
  //   liveChatDisplay(message);
  // };
  //------------------------------


  /** socket.io implementation */
  //-------------------------------
  const socket = io("ws://localhost:4000");    //  here we establish connection with the socket.io server

  chatMsgForm.addEventListener("submit", async (event) => {
    try {
      event.preventDefault();
      const newChatObj = {
        sentChat: document.getElementById("messageInput").value.trim(),
      };

      const newChat = await axios.post("/chat/add-chat", newChatObj, {
        // here i'm making this axios api call for saving the chat msg in the database so that it can be recovered later on page refresh and from here the recived promise response msg will getpassed through socket server
        headers: { Authorization: getToken() },
      });

      console.log("new saved chat",newChat.data.chatMsg);

      socket.emit("chat-message",newChat.data.chatMsg); //  we are sending the input chat msg to the webSocket server and we should keep 1st argument of string i.e. "chat-message" same as in .on() method in server side

      chatMsgForm.reset();
      chatFormSubmitBtn.disabled = true;
    } catch (err) {
      console.log(err);
      alert(err.response.data.message);
    }
  });

  socket.on("chat-message",({connectionId,message})=>{
    console.log(`new msg from ${connectionId}:`, message);
    liveChatDisplay(message);
  })
  //------------------------------------------------

}

async function fetchChat() {
  try {
    console.log("chat msg requested");
    const allChat = await axios.get("/chat/fetch-msgs", {
      headers: { Authorization: getToken() },
    });

    console.log("all chat", allChat.data);

    liveChatDisplay(allChat.data);
  } catch (err) {
    console.log(err);
  }
}

/** fetchChat function for handling long poling */
//--------------------------------------------------
// async function fetchChat() {
//   try {
//     // console.log("chat page");
//     console.log("chat msg requested");
//     const allChat = await axios.get("/chat/fetch-msgs", {   // here in long polling after creating api call of get request for fetching msgs it remains in pending state until in the backend, either (the set timer for holding the response got ended which doesn't depend on any other client request) or (any post request for new msg got created and once post request for new msg is created, then this one pending get request and also the post request promise got completed)
//       headers: { Authorization: getToken() },
//     });

//     console.log("all chat", allChat.data);

//     liveChatDisplay(allChat.data);

//     console.log("request closed");
//     fetchChat();       // here we are using recursion of function call so that new get request is always there in the server to fetch the msg and never get ended
//   } catch (err) {
//     console.log(err);
//   }
// }
//------------------------------------------------------

function liveChatDisplay(chatMsgs) {
  const msgDisplayBox = document.querySelector(".messages");

  let chatList = document.querySelector(".msgList");

  if (!chatList) {
    chatList = document.createElement("ul");
    chatList.className = "msgList";
    msgDisplayBox.appendChild(chatList);
  }

  if (typeof chatMsgs === "string") {
    const newLi = document.createElement("li");
    newLi.innerText = chatMsgs;

    chatList.appendChild(newLi);
    return;
  }

  chatMsgs.forEach((msg) => {
    const msgId = document.getElementById(msg.id);
    if (msgId) {
      return;
    }
    const newLi = document.createElement("li");
    newLi.id = msg.id;
    newLi.className = msg.UserId;

    newLi.innerText = msg.chatMsg;

    chatList.appendChild(newLi);
  });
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
