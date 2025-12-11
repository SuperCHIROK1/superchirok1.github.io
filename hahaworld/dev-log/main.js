async function loadDevlog() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();

        const progressElement = document.getElementById('progress');
        progressElement.textContent = data.procent;

        const messagesContainer = document.getElementById('messages');
        messagesContainer.innerHTML = '';

        data.log.forEach((message, index) => {
            const messageCard = document.createElement('div');
            messageCard.className = 'message-card';
            messageCard.style.animationDelay = `${index * 0.1}s`;

            messageCard.innerHTML = `
                <div class="message-header">
                    <span class="message-id">#${index + 1}</span>
                    <span class="message-author">@${message.author}</span>
                </div>
                <div class="message-footer">
                    <p class="message-text">${message.text}</p>
                    <span class="message-date">${message.date}</span>
                </div>
            `;

            messagesContainer.appendChild(messageCard);
        });
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        document.getElementById('messages').innerHTML = '<p style="color: red; text-align: center;">Ошибка загрузки данных</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadDevlog);
