// ============================================================
// CHATBOT - Draggable AutoAssist
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
});

function initChatbot() {
    const wrapper = document.getElementById('chatbotWrapper');
    const toggle = document.getElementById('chatbotToggle');
    const window = document.getElementById('chatbotWindow');
    const close = document.getElementById('chatbotClose');
    const minimize = document.getElementById('chatbotMinimize');
    const input = document.getElementById('chatbotInput');
    const send = document.getElementById('chatbotSend');
    const messages = document.getElementById('chatbotMessages');
    const header = document.getElementById('chatbotHeader');
    
    let isMinimized = false;
    let isDragging = false;
    let offsetX = 0,
        offsetY = 0;
    
    // ===== TOGGLE CHATBOT =====
    toggle.addEventListener('click', function() {
        window.classList.toggle('open');
        if (window.classList.contains('open')) {
            this.style.display = 'none';
        }
    });
    
    // ===== CLOSE CHATBOT =====
    close.addEventListener('click', function() {
        window.classList.remove('open');
        toggle.style.display = 'flex';
    });
    
    // ===== MINIMIZE CHATBOT =====
    minimize.addEventListener('click', function() {
        isMinimized = !isMinimized;
        const icon = this.querySelector('i');
        if (isMinimized) {
            window.style.height = '60px';
            window.querySelector('.chatbot-messages').style.display = 'none';
            window.querySelector('.chatbot-input').style.display = 'none';
            icon.className = 'fas fa-expand';
        } else {
            window.style.height = '500px';
            window.querySelector('.chatbot-messages').style.display = 'flex';
            window.querySelector('.chatbot-input').style.display = 'flex';
            icon.className = 'fas fa-minus';
        }
    });
    
    // ===== SEND MESSAGE =====
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        
        // Add user message
        addMessage(text, 'user');
        input.value = '';
        
        // Auto-reply
        setTimeout(() => {
            const reply = getAutoReply(text);
            addMessage(reply, 'bot');
        }, 600 + Math.random() * 800);
    }
    
    send.addEventListener('click', sendMessage);
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });
    
    // ===== ADD MESSAGE =====
    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `chatbot-msg ${sender}`;
        
        const time = new Date();
        const timeStr = time.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const icon = sender === 'bot' ? 'fa-robot' : 'fa-user';
        const iconColor = sender === 'bot' ? 'var(--primary)' : 'white';
        
        div.innerHTML = `
            <div class="chatbot-msg-content">
                <i class="fas ${icon}" style="color:${iconColor};"></i>
                <p>${text}</p>
            </div>
            <span class="chatbot-msg-time">${timeStr}</span>
        `;
        
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }
    
    // ===== AUTO-REPLY LOGIC =====
    function getAutoReply(message) {
        const msg = message.toLowerCase();
        
        const replies = {
            'hello|hi|hey|good morning|good evening': 'Hello! 👋 How can I help you with your car search today?',
            'car|cars|vehicle|auto': 'We have an amazing collection of luxury and sports cars! 🚗 What type are you looking for?',
            'lamborghini|ferrari|porsche|bmw|mercedes|audi|mclaren|bugatti': 
                `Great choice! We have ${msg.charAt(0).toUpperCase() + msg.slice(1)} models available. Check out our collection section! 🏎️`,
            'price|cost|expensive|budget': 'Our cars range from $50,000 to over $3,000,000. We have options for every budget! 💰',
            'test drive|drive|test': 'You can schedule a test drive by contacting our team. We\'ll be happy to arrange it! 📅',
            'finance|loan|payment|pay': 'We offer flexible financing options with competitive rates. Contact us for a personalized quote! 💳',
            '3d|viewer|360': 'Our 3D viewer lets you explore any car in 360°. Just click "View Details" on any car! 🎨',
            'help|support|assist|about': 'I\'m here to help! You can ask me about cars, pricing, financing, or anything else. 💬',
            'thanks|thank you|ty': 'You\'re welcome! 😊 Let me know if you need anything else.',
            'bye|goodbye|see you': 'Goodbye! Have a great day! 👋 Come back anytime!',
            'who|you|name': 'I\'m AutoAssist, your AI car shopping assistant! 🤖 I\'m here to help you find your dream car.'
        };
        
        for (const [pattern, reply] of Object.entries(replies)) {
            const regex = new RegExp(pattern, 'i');
            if (regex.test(msg)) {
                return reply;
            }
        }
        
        // Default response
        const defaults = [
            'That\'s a great question! Let me connect you with our expert team. 🤝',
            'Interesting! Tell me more about what you\'re looking for. 🚗',
            'I\'d love to help with that! Can you be more specific? 😊',
            'Let me check that for you. One moment please... 🔍',
            'I\'m not sure I understand. Can you rephrase that? 🤔'
        ];
        
        return defaults[Math.floor(Math.random() * defaults.length)];
    }
    
    // ===== DRAG FUNCTIONALITY =====
    header.addEventListener('mousedown', startDrag);
    header.addEventListener('touchstart', startDragTouch, { passive: true });
    
    function startDrag(e) {
        isDragging = true;
        const rect = wrapper.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', stopDrag);
        header.style.cursor = 'grabbing';
    }
    
    function startDragTouch(e) {
        const touch = e.touches[0];
        const rect = wrapper.getBoundingClientRect();
        offsetX = touch.clientX - rect.left;
        offsetY = touch.clientY - rect.top;
        document.addEventListener('touchmove', onDragTouch, { passive: true });
        document.addEventListener('touchend', stopDragTouch, { passive: true });
    }
    
    function onDrag(e) {
        if (!isDragging) return;
        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;
        
        // Keep within viewport
        const maxX = window.innerWidth - wrapper.offsetWidth;
        const maxY = window.innerHeight - wrapper.offsetHeight - 20;
        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));
        
        wrapper.style.left = x + 'px';
        wrapper.style.top = y + 'px';
        wrapper.style.right = 'auto';
        wrapper.style.bottom = 'auto';
    }
    
    function onDragTouch(e) {
        const touch = e.touches[0];
        let x = touch.clientX - offsetX;
        let y = touch.clientY - offsetY;
        
        const maxX = window.innerWidth - wrapper.offsetWidth;
        const maxY = window.innerHeight - wrapper.offsetHeight - 20;
        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));
        
        wrapper.style.left = x + 'px';
        wrapper.style.top = y + 'px';
        wrapper.style.right = 'auto';
        wrapper.style.bottom = 'auto';
    }
    
    function stopDrag() {
        isDragging = false;
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', stopDrag);
        header.style.cursor = 'grab';
    }
    
    function stopDragTouch() {
        document.removeEventListener('touchmove', onDragTouch);
        document.removeEventListener('touchend', stopDragTouch);
    }
    
    // ===== INITIAL GREETING AFTER DELAY =====
    setTimeout(() => {
        if (!window.classList.contains('open')) {
            toggle.style.display = 'flex';
            // Add a small bounce animation
            toggle.style.animation = 'bounce 1s ease 3';
            setTimeout(() => {
                toggle.style.animation = '';
            }, 3000);
        }
    }, 3000);
    
    console.log('🤖 Chatbot initialized!');
}

// Add bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.15); }
    }
`;
document.head.appendChild(style);