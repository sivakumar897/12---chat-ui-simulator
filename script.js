const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");
    userInput.value = "";

    setTimeout(() => {
        const botReply = getBotReply(message);
        addMessage(botReply, "bot");
    }, 800);
}

function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! 👋 How can I help you?";
    }
    else if (message.includes("how are you")) {
        return "I'm just a demo bot, but I'm working perfectly 😎";
    }
    else if (message.includes("your name")) {
        return "I am a simple JavaScript Chat Bot.";
    }
    else if (message.includes("bye")) {
        return "Goodbye! Have a great day 😊";
    }
    else {
        return "You said: " + message;
    }
}
