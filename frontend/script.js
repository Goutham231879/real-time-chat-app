const socket = io("http://localhost:5000");

const username = prompt("Enter your name:") || "Anonymous";
socket.emit("join", username);

const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const messagesDiv = document.getElementById("messages");

sendBtn.onclick = () => {
  const message = msgInput.value.trim();
  if (message) {
    socket.emit("sendMessage", message);
    msgInput.value = "";
  }
};

socket.on("message", (data) => {
  const msgElem = document.createElement("div");
  msgElem.classList.add("message");
  if (data.user === "System") msgElem.classList.add("system");
  msgElem.innerText = `${data.user}: ${data.text}`;
  messagesDiv.appendChild(msgElem);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
