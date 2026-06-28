document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const sendBtn = document.getElementById('send-btn');

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const message = userInput.value.trim();
        if (!message) return;

        // Tambahkan pesan user ke UI
        addMessageToChat(message, 'user');
        
        // Reset input dan disable form sementara
        userInput.value = '';
        userInput.disabled = true;
        sendBtn.disabled = true;

        // Tampilkan indikator loading
        const loadingId = addLoadingIndicator();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message })
            });

            const data = await response.json();
            
            // Hapus loading
            removeMessage(loadingId);

            if (response.ok) {
                // Tampilkan respons AI
                const formattedText = formatResponse(data.result);
                addMessageToChat(formattedText, 'bot', true);
            } else {
                addMessageToChat('Maaf, terjadi kesalahan: ' + (data.error || 'Server error'), 'bot');
            }
        } catch (error) {
            removeMessage(loadingId);
            addMessageToChat('Maaf, tidak dapat terhubung ke server.', 'bot');
            console.error('Error:', error);
        } finally {
            // Re-enable form
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }
    });

    function addMessageToChat(text, sender, isHTML = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        
        if (isHTML) {
            contentDiv.innerHTML = text;
        } else {
            contentDiv.textContent = text;
        }
        
        messageDiv.appendChild(contentDiv);
        chatBox.appendChild(messageDiv);
        
        scrollToBottom();
    }

    function addLoadingIndicator() {
        const id = 'loading-' + Date.now();
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'bot');
        messageDiv.id = id;
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        
        contentDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        messageDiv.appendChild(contentDiv);
        chatBox.appendChild(messageDiv);
        scrollToBottom();
        
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) {
            el.remove();
        }
    }

    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }
    
    function formatResponse(text) {
        if (!text) return "";
        
        // Format teks sederhana dari Markdown ke HTML
        let formatted = text;
        
        // Bold
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Italic
        formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        // List items
        formatted = formatted.replace(/^\* (.*$)/gim, '<ul><li>$1</li></ul>');
        formatted = formatted.replace(/<\/ul>\n<ul>/gim, '\n');
        
        formatted = formatted.replace(/^- (.*$)/gim, '<ul><li>$1</li></ul>');
        formatted = formatted.replace(/<\/ul>\n<ul>/gim, '\n');
        
        // Line breaks (jangan ubah newlines di dalam ul/li jika perlu, tapi kita buat simple saja)
        formatted = formatted.replace(/\n/g, '<br>');
        
        // Bersihkan br dalam list
        formatted = formatted.replace(/<\/li><br>/g, '</li>');
        formatted = formatted.replace(/<\/ul><br>/g, '</ul>');
        
        return formatted;
    }
});
