// Game Logic Exports

// GRAVITY FALLS QUIZ LOGIC
window.submitGravity = function (char) {
    document.getElementById('gravity-quiz-container').style.display = 'none';
    const resultDiv = document.getElementById('gravity-result');
    const title = document.getElementById('gravity-result-title');
    const prizeDiv = document.getElementById('gravity-prize-container');
    const letterEl = document.getElementById('gravity-letter');

    resultDiv.style.display = 'block';

    if (char === 'stan') {
        title.textContent = window.getText ? window.getText('gravity_result_stan') : "You are UNCLE STAN!";
        title.setAttribute('data-i18n', 'gravity_result_stan');
        letterEl.textContent = 'L';
        prizeDiv.style.display = 'block';
    } else {
        title.textContent = window.getText ? window.getText('gravity_result_other') : "You are SOOS!";
        title.setAttribute('data-i18n', 'gravity_result_other');
        letterEl.textContent = 'g';
        prizeDiv.style.display = 'block';
    }
};

// GIFT UNLOCK LOGIC
window.unlockGift1 = function () {
    const code = document.getElementById('code1').value.toUpperCase();
    const msg = document.getElementById('msg1');
    const img = document.getElementById('gift1-img');

    // Normal Code: QJ7
    if (code === 'QJ7' || code === 'TEST') {
        msg.style.color = '#00ff00';
        msg.textContent = window.getText ? window.getText('gift_unlocked') : 'ACCESS GRANTED';
        msg.setAttribute('data-i18n', 'gift_unlocked');
        img.style.display = 'block';
    } else {
        msg.style.color = 'red';
        msg.textContent = 'ACCESS DENIED';
    }
};

window.unlockGift2 = function () {
    const codeInput = document.getElementById('code2');
    const code = codeInput.value.toUpperCase();
    const msg = document.getElementById('msg2');
    const img = document.getElementById('gift2-img');
    const loadCont = document.getElementById('loading-container');
    const loadFill = document.getElementById('loading-fill');
    const loadText = document.getElementById('loading-text');

    // Hard Code: h2g -> H2G (because of toUpperCase)
    // We compare with H2G
    if (code === 'H2G' || code === 'HARD') {
        msg.style.display = 'none';
        loadCont.style.display = 'block';
        loadText.style.display = 'block';
        loadText.textContent = "0%";

        // Disable input while loading
        codeInput.disabled = true;

        let progress = 0;

        const totalTime = 100000; // 100s
        const intervalTime = 100;
        const steps = totalTime / intervalTime;

        msg.textContent = window.getText ? window.getText('loading_msg') : "DECRYPTING...";
        msg.setAttribute('data-i18n', 'loading_msg');
        msg.style.color = '#00ffff';
        msg.style.display = 'block';

        const interval = setInterval(() => {
            progress += (100 / steps);

            // Visual clamp
            let visualProgress = Math.min(100, progress);

            loadFill.style.width = visualProgress + '%';
            loadText.textContent = Math.floor(visualProgress) + "%";

            if (progress >= 100) {
                clearInterval(interval);
                loadCont.style.display = 'none';
                loadText.style.display = 'none';

                msg.textContent = window.getText ? window.getText('gift_unlocked') : 'ACCESS GRANTED';
                msg.setAttribute('data-i18n', 'gift_unlocked');
                msg.style.color = '#00ff00';
                img.style.display = 'block';
                codeInput.disabled = false;
            }
        }, intervalTime);

    } else {
        msg.style.color = 'red';
        msg.textContent = 'ACCESS DENIED';
        msg.style.display = 'block';
    }
};
