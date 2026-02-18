var socket = io();

// Get elements
const messageInput = document.getElementById('message_input');
const messagesDiv = document.getElementById('messages');
const usernameInput = document.getElementById('username');

// Send message function
function sendMessage() {
    const msg = messageInput.value;
    const user = usernameInput.value || 'Anonymous';

    if (msg.trim() !== "") {
        socket.emit('message', { user: user, text: msg });
        messageInput.value = '';
    }
}

// Allow sending with Enter key
messageInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});

// Receive message event
socket.on('message', function (data) {
    const item = document.createElement('div');
    const currentUser = usernameInput.value || 'Anonymous';

    item.classList.add('message');

    // Check if the message is from the current user
    if (data.user === currentUser) {
        item.classList.add('local');
    } else {
        item.classList.add('remote');
    }

    item.innerHTML = `
        <span class="message-meta">${data.user}</span>
        ${data.text}
    `;

    messagesDiv.appendChild(item);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
});
