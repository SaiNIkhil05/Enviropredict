document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const messagesContainer = document.getElementById('chat-messages');
    const typingIndicator = document.getElementById('typing-indicator');

    if (chatForm) {
        chatForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (!message) return;

            // 1. Add User Message
            addMessage(message, 'user');
            chatInput.value = '';

            // 2. Show Typing Indicator
            showTyping(true);

            try {
                // 3. Call Backend
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message })
                });

                const data = await response.json();

                // 4. Hide Typing & Show AI Response
                showTyping(false);
                if (data.reply) {
                    addMessage(data.reply, 'bot');
                } else {
                    addMessage("I'm having trouble connecting to my knowledge base. Please try again.", 'bot');
                }

            } catch (error) {
                console.error("Chat Error:", error);
                showTyping(false);
                addMessage("⚠️ Connection error. Is the server running?", 'bot');
            }
        });
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('message', sender);
        div.innerHTML = text; // Allow HTML for formatting if needed
        messagesContainer.appendChild(div);
        scrollToBottom();
    }

    function showTyping(show) {
        typingIndicator.style.display = show ? 'flex' : 'none';
        scrollToBottom();
    }

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
});
