document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    
    // YES button click - redirect to success page
    yesBtn.addEventListener('click', function() {
        window.location.href = 'success.html';
    });
    
    // NO button movement on hover/click
    let moveCount = 0;
    
    function moveNoButton() {
        moveCount++;
        const maxX = window.innerWidth - noBtn.offsetWidth - 50;
        const maxY = window.innerHeight - noBtn.offsetHeight - 50;
        
        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.zIndex = '1000';
        
        // Make it harder to click after each attempt
        if (moveCount > 3) {
            noBtn.style.transform = 'scale(0.8)';
        }
        if (moveCount > 5) {
            noBtn.style.opacity = '0.7';
            noBtn.textContent = 'NO? 😢';
        }
    }
    
    noBtn.addEventListener('mouseenter', moveNoButton);
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        moveNoButton();
    });
    
    // Make YES button more attractive over time
    setTimeout(() => {
        yesBtn.style.animation = 'pulse 1s infinite';
        yesBtn.textContent = 'YES! 💕';
    }, 3000);
});

// Add pulse animation via CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);