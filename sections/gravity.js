window.siteSections = window.siteSections || {};
window.siteSections['gravity'] = `
<div class="hero-box" style="background: linear-gradient(to right, #2a0a29, #000000); position: relative;">
    <div style="text-align: center; z-index: 2; color: #fff;">
        <h2 style="font-family: 'Courier New', monospace; letter-spacing: -2px; text-shadow: 2px 2px #ff00ff;" data-i18n="gravity_title">GRAVITY FALLS QUIZ</h2>
        <p data-i18n="gravity_subtitle">WHICH CHARACTER ARE YOU?</p>
    </div>
</div>

<div class="content-item" style="background: #e6e6fa; border: 4px solid #4b0082;">
    <div class="item-header" style="background: #4b0082; color: #fff;">
        <h3 data-i18n="gravity_start">Start Quiz</h3>
    </div>
    <div class="item-body" style="display: block; text-align: center; padding: 20px;">
        <div id="gravity-quiz-container">
            <h4 data-i18n="gravity_q1">What is your perfect weekend?</h4>
            <div style="display: flex; flex-direction: column; gap: 10px; max-width: 300px; margin: 0 auto;">
                <button class="btn-retro" onclick="submitGravity('stan')" data-i18n="gravity_a1_2">SCAM... I mean selling stuff</button>
                <button class="btn-retro" onclick="submitGravity('soos')" data-i18n="gravity_a1_3">Eating snacks</button>
                <button class="btn-retro" onclick="submitGravity('dipper')" data-i18n="gravity_a1_1">Reading mysteries</button>
                <button class="btn-retro" onclick="submitGravity('mabel')" data-i18n="gravity_a1_4">Being weird</button>
            </div>
        </div>
        <div id="gravity-result" style="display: none; margin-top: 20px;">
            <h3 id="gravity-result-title" style="color: #4b0082; font-size: 24px;"></h3>
            <div id="gravity-prize-container" style="display: none; margin-top: 15px; border: 2px dashed #4b0082; padding: 10px;">
                <p>SECRET LETTER FOUND:</p>
                <h1 id="gravity-letter" style="color: #ff00ff; font-size: 50px; margin: 0;"></h1>
            </div>
        </div>
    </div>
</div>

<script>
window.submitGravity = function(char) {
    document.getElementById('gravity-quiz-container').style.display = 'none';
    const resultDiv = document.getElementById('gravity-result');
    const title = document.getElementById('gravity-result-title');
    const prizeDiv = document.getElementById('gravity-prize-container');
    const letterEl = document.getElementById('gravity-letter');
    
    resultDiv.style.display = 'block';
    
    // Logic: Stan -> L, Others -> g
    if (char === 'stan') {
        title.textContent = window.getText ? window.getText('gravity_result_stan') : "You are UNCLE STAN!";
        title.setAttribute('data-i18n', 'gravity_result_stan');
        letterEl.textContent = 'L';
        prizeDiv.style.display = 'block';
    } else {
        // Just for fun/demo, map others to Soos or specific
        title.textContent = window.getText ? window.getText('gravity_result_other') : "You are SOOS!";
        title.setAttribute('data-i18n', 'gravity_result_other');
        
        // User requested: "normal game L, hard mode (or other outcome) g"
        // Let's interpret 'stan' as the 'normal' win target for L.
        // And let's interpret 'soos' (or just "not stan"?) as the 'hard' one? 
        // User said: "if pass for uncle stan give L"
        // "give ,erde g reward" -> likely "letter g reward" for... "playing normal game"?
        // Wait, user said: "for ordinary game you get L if you pass for Uncle Stan"
        // "give ,erde g reward" -> Maybe "hard mode" equivalent?
        // Let's make "Stan" = L. And maybe a specific hidden button or random chance?
        // Or actually, let's just make any other result give 'g' for now based on user phrasing "and do the last tab gift...". 
        // User text: "for ordinary game you give letter L if pass for Uncle Stan, give ,erde g reward"
        // "erde g" might mean "letter g" in typos?
        // Let's assume: Stan = L. Others = g.
        
        letterEl.textContent = 'g';
        prizeDiv.style.display = 'block';
    }
}
</script>
`;
