let noClickCount = 0;

function handleYes() {
    showSuccess();
}

function handleNo() {
    noClickCount++;
    const btnNo = document.querySelector('#step1 .btn-no');
    btnNo.classList.add('shrinking');
    
    const btnYes = document.querySelector('#step1 .btn-yes');
    btnYes.style.transform = 'scale(1.15)';
    
    setTimeout(() => {
        document.getElementById('step1').classList.add('hidden');
        document.getElementById('step2').classList.remove('hidden');
        document.body.className = 'step-2';
    }, 300);
}

function goToStep3() {
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.remove('hidden');
    document.body.className = 'step-3';
}

function goToStep4() {
    document.getElementById('step3').classList.add('hidden');
    document.getElementById('step4').classList.remove('hidden');
    document.body.className = 'step-4';
}

function startLoading() {
    const progressBar = document.getElementById('progressBar');
    const percentage = document.getElementById('percentage');
    const continueBtn = document.getElementById('continueBtn');
    
    continueBtn.disabled = true;
    continueBtn.style.opacity = '0.5';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        percentage.textContent = Math.floor(progress) + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('step4').classList.add('hidden');
                document.getElementById('step5').classList.remove('hidden');
                document.body.className = 'step-5';
            }, 800);
        }
    }, 150);
}

function finalYes() {
    showSuccess();
}

function finalNo() {
    const step5 = document.getElementById('step5');
    const resultMessage = step5.querySelector('.result-message');
    resultMessage.innerHTML = `That's okay! Take your time 💭<br><br>But just so you know...<br>I'll be here waiting with<br>hearts in my eyes! 😊💕<br><br><span style="font-size: 40px;">💝 ✨ 🌹</span>`;
    step5.querySelector('.button-container').style.display = 'none';
}

function showSuccess() {
    document.querySelectorAll('.card').forEach(card => card.classList.add('hidden'));
    document.getElementById('step6').classList.remove('hidden');
    document.body.className = 'step-5';
    createConfetti();
    
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
    }
}

function createConfetti() {
    const emojis = ['💕', '💖', '💗', '💘', '✨', '🎉', '💝', '🌹'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-50px';
            confetti.style.fontSize = '25px';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;
            confetti.style.zIndex = '9999';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

setInterval(() => {
    if (Math.random() > 0.7) {
        const heart = document.createElement('div');
        heart.className = 'heart-decoration';
        heart.textContent = ['💕', '💖', '💗', '💝'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px';
        heart.style.animation = 'floatUp 8s ease-in-out';
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 8000);
    }
}, 2000);
