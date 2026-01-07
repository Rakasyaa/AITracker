// AI Chat Functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const newChatBtn = document.getElementById('newChatBtn');
    
    // Sample AI responses
    const aiResponses = {
        default: "Saya memahami pertanyaan Anda. Bisakah Anda memberikan lebih banyak detail agar saya dapat membantu dengan lebih baik?",
        explain: "Tentu! Saya akan menjelaskan konsep ini dengan cara yang mudah dipahami...",
        example: "Berikut adalah contoh yang dapat membantu Anda memahami konsep ini...",
        summary: "Berikut adalah ringkasan dari topik yang kita bahas..."
    };
    
    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            const aiResponse = getAIResponse(message);
            addMessage(aiResponse, 'ai');
        }, 1000);
    }
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const currentTime = new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        if (sender === 'ai') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        ${getMessageLabel(text)}
                        <p>${text}</p>
                    </div>
                    <span class="message-time">${currentTime}</span>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <div class="message-bubble">
                        <p>${text}</p>
                    </div>
                    <span class="message-time">${currentTime}</span>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Get message label based on content
    function getMessageLabel(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('jelaskan') || lowerMessage.includes('penjelasan')) {
            return `<div class="message-label explanation">
                        <i class="fas fa-lightbulb"></i>
                        Penjelasan Konsep
                    </div>`;
        } else if (lowerMessage.includes('contoh')) {
            return `<div class="message-label example">
                        <i class="fas fa-book-open"></i>
                        Contoh Soal
                    </div>`;
        } else if (lowerMessage.includes('ringkasan')) {
            return `<div class="message-label summary">
                        <i class="fas fa-list"></i>
                        Ringkasan
                    </div>`;
        }
        
        return '';
    }
    
    // Get AI response based on user message
    function getAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('jelaskan') || lowerMessage.includes('apa itu')) {
            return "Saya akan menjelaskan konsep ini secara detail. Konsep ini penting untuk dipahami karena merupakan fondasi dari topik yang lebih kompleks. Mari kita mulai dari definisi dasar dan contoh sederhana.";
        } else if (lowerMessage.includes('contoh')) {
            return "Berikut adalah contoh yang dapat membantu pemahaman Anda. Perhatikan langkah-langkah penyelesaiannya dan coba kerjakan soal serupa dengan variasi berbeda.";
        } else if (lowerMessage.includes('ringkasan')) {
            return "Berikut ringkasan singkat dari topik ini: Poin-poin utama mencakup konsep dasar, aplikasi praktis, dan cara penyelesaian masalah terkait.";
        } else if (lowerMessage.includes('cara')) {
            return "Untuk menyelesaikan ini, ikuti langkah-langkah berikut: 1) Pahami konsep dasar, 2) Identifikasi informasi yang diberikan, 3) Terapkan rumus atau metode yang sesuai, 4) Verifikasi jawaban Anda.";
        }
        
        return "Pertanyaan yang bagus! Saya akan membantu Anda memahami ini. Bisakah Anda memberikan lebih banyak konteks tentang apa yang ingin Anda pelajari?";
    }
    
    // Event listeners
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    if (newChatBtn) {
        newChatBtn.addEventListener('click', function() {
            if (confirm('Memulai chat baru akan menyimpan riwayat saat ini. Lanjutkan?')) {
                // Clear chat messages except welcome message
                const welcomeMessage = chatMessages.querySelector('.message');
                chatMessages.innerHTML = '';
                if (welcomeMessage) {
                    chatMessages.appendChild(welcomeMessage.cloneNode(true));
                }
            }
        });
    }
    
    // Quick suggestions
    const suggestionChips = document.querySelectorAll('.suggestion-chip');
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', function() {
            const text = this.textContent.trim();
            chatInput.value = text;
            chatInput.focus();
        });
    });
    
    // History items
    const historyItems = document.querySelectorAll('.history-item');
    historyItems.forEach(item => {
        item.addEventListener('click', function() {
            historyItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
