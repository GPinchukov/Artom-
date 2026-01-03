window.siteSections = window.siteSections || {};
window.siteSections['gift'] = `
<style>
    .lock-card {
        background: #050505;
        border: 2px solid #222;
        padding: 40px;
        margin-bottom: 30px;
        color: #fff;
        text-align: center;
        position: relative;
        overflow: hidden;
        border-radius: 0;
    }
    .lock-input {
        background: #000;
        color: var(--monster-green);
        font-family: 'Courier New', monospace;
        font-size: 32px;
        letter-spacing: 12px;
        padding: 15px;
        width: 180px;
        text-align: center;
        border: 2px solid var(--monster-green-dark);
        margin-bottom: 20px;
        text-transform: uppercase;
        box-shadow: inset 0 0 15px rgba(57, 255, 20, 0.1);
    }
    .loading-bar-container {
        width: 100%;
        height: 10px;
        background: #111;
        border: 1px solid #333;
        margin-top: 25px;
        display: none;
        position: relative;
    }
    .loading-bar-fill {
        width: 0%;
        height: 100%;
        background: var(--monster-green);
        box-shadow: 0 0 15px var(--monster-green);
        transition: width 0.1s linear;
    }
    .gift-img {
        max-width: 100%; 
        border: 4px solid var(--monster-green);
        display: none;
        margin-top: 30px;
        box-shadow: 0 0 30px var(--monster-green-dark);
        filter: grayscale(80%) brightness(1.2);
    }
</style>

<div class="hero-box" style="background: #000; padding: 45px; border: 4px solid var(--monster-green); margin-bottom: 40px; box-shadow: 0 0 40px var(--monster-green-dark); position: relative;">
    <div class="tech-corner top-left"></div>
    <div class="tech-corner bottom-right"></div>
    <div style="text-align: center;">
        <h2 style="color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green); font-size: 45px; margin: 0; text-transform: uppercase; letter-spacing: -2px;" data-i18n="gift_title">CENTRAL_VAULT_DECRYPTION</h2>
        <p style="color: #444; font-weight: bold; margin-top: 15px; letter-spacing: 5px; font-size: 12px;">ENTER_CREDENTIALS_FOR_LEVEL_ACCESS</p>
    </div>
</div>

<!-- Lock 1 -->
<div class="lock-card">
    <div class="tech-corner top-right" style="border-width: 1px;"></div>
    <h3 style="color: var(--monster-green); font-size: 26px; text-shadow: 0 0 10px var(--monster-green-dark); text-transform: uppercase; letter-spacing: 2px;">⚡ ACCESS_LEVEL_1</h3>
    <p style="font-size: 11px; margin-bottom: 25px; color: #555;">[ INPUT 3-CHARACTER NORMAL_FRAGMENT ]</p>
    <input type="text" id="code1" class="lock-input" maxlength="3" placeholder="---">
    <br>
    <button class="btn-retro" onclick="unlockGift1()" style="width: 250px;">INITIALIZE_DECRYPTION</button>
    <div id="msg1" style="color: #ff0000; margin-top: 25px; font-weight: bold; font-family: monospace; font-size: 11px; letter-spacing: 1px;"></div>
    <img id="gift1-img" src="img/gift1.png" class="gift-img">
</div>

<!-- Lock 2 -->
<div class="lock-card" style="border-color: var(--monster-green-dark);">
    <div class="tech-corner top-left" style="border-width: 1px;"></div>
    <h3 style="color: #ff0000; font-size: 26px; text-shadow: 0 0 10px rgba(255,0,0,0.5); text-transform: uppercase; letter-spacing: 2px;">⚠️ ACCESS_LEVEL_XT</h3>
    <p style="font-size: 11px; margin-bottom: 25px; color: #555;">[ INPUT 3-CHARACTER HARDCORE_FRAGMENT ]</p>
    <input type="text" id="code2" class="lock-input" maxlength="3" placeholder="---" style="border-color: #500; color: #f00;">
    <br>
    <button class="btn-retro" onclick="unlockGift2()" style="width: 250px; border-color: #ff0000; color: #ff0000;">OVERRIDE_SYSTEM</button>
    <div id="loading-container" class="loading-bar-container">
        <div id="loading-fill" class="loading-bar-fill"></div>
    </div>
    <div id="loading-text" style="color: var(--monster-green); font-family: 'Courier New'; font-weight: bold; margin-top: 10px; display: none; font-size: 10px;">0%</div>
    <div id="msg2" style="color: #ff0000; margin-top: 25px; font-weight: bold; font-family: monospace; font-size: 11px; letter-spacing: 1px;"></div>
    <img id="gift2-img" src="img/gift2.png" class="gift-img">
</div>

<script>
window.unlockGift1 = function() {
    const code = document.getElementById('code1').value;
    const msg = document.getElementById('msg1');
    const img = document.getElementById('gift1-img');
    
    if (code === 'QJ7' || code.toUpperCase() === 'ABC') {
        msg.style.color = 'var(--monster-green)';
        msg.textContent = '> [ STATUS: GRANTED ] - DECRYPTING PRIZE_FILE_01';
        img.style.display = 'block';
        img.style.margin = '30px auto';
    } else {
        msg.style.color = '#ff0000';
        msg.textContent = '> [ STATUS: DENIED ] - INVALID_FRAGMENT_ID';
    }
};

window.unlockGift2 = function() {
    const code = document.getElementById('code2').value;
    const msg = document.getElementById('msg2');
    const img = document.getElementById('gift2-img');
    const loadCont = document.getElementById('loading-container');
    const loadFill = document.getElementById('loading-fill');
    
    if (code === 'h28' || code.toUpperCase() === 'XYZ') {
        msg.style.display = 'none';
        loadCont.style.display = 'block';
        let progress = 0;
        
        msg.textContent = "> BRUTE_FORCING_ENCRYPTION_LAYER...";
        msg.style.color = '#ff0000';
        msg.style.display = 'block';
        
        const interval = setInterval(() => {
            progress += 1;
            loadFill.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                loadCont.style.display = 'none';
                msg.textContent = '> [ STATUS: SUCCESS ] - HARDCORE_VAULT_OPEN';
                msg.style.color = 'var(--monster-green)';
                img.style.display = 'block';
                img.style.margin = '30px auto';
            }
        }, 50); 
        
    } else {
        msg.style.color = '#ff0000';
        msg.textContent = '> [ STATUS: DENIED ] - CRITICAL_FAILURE';
        msg.style.display = 'block';
    }
};
</script>
`;
