window.siteSections = window.siteSections || {};
window.siteSections['music'] = `
<div class="box" style="max-width: 800px; margin: 0 auto 30px auto; border-radius: 0; border: 2px solid var(--monster-green); background: #000; box-shadow: 0 0 30px rgba(57, 255, 20, 0.3);">
    <div class="box-body" style="display: flex; align-items: center; gap: 20px; padding: 20px; background: #050505;">
        <div style="position: relative;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100px; height: 100px; background: var(--monster-green); filter: blur(40px); opacity: 0.15; border-radius: 50%;"></div>
            <img id="oxxy-face-hero" src="IMG/serdce.png" alt="Heart" style="position: relative; width: 90px; height: 90px; border: 4px solid var(--monster-green); background: #000; object-fit: cover; animation: float 3s ease-in-out infinite; filter: grayscale(100%) brightness(1.2);">
        </div>
        <div class="hero-content" style="text-align: left;">
            <h2 style="font-size: 36px; font-family: var(--font-head); color: #fff; text-shadow: 0 0 15px var(--monster-green); margin: 0; letter-spacing: -1px; text-transform: uppercase;" data-i18n="quiz_title">SONIC_INTERFERENCE</h2>
            <div style="margin-top: 10px;">
                <div style="background: #000; color: var(--monster-green); display: inline-block; padding: 8px 20px; border: 2px solid var(--monster-green); font-family: var(--font-head); font-size: 11px; letter-spacing: 1px; transform: skewX(-10deg);" data-i18n="quiz_subtitle">
                    DECRYPT AUDIO FREQUENCIES
                </div>
            </div>
        </div>
    </div>
</div>

<div class="music-quiz-container" style="position: relative; width: 100%; max-width: 800px; margin: 0 auto; background: #000; border: 4px solid #1a1a1a; border-radius: 0; overflow: hidden; min-height: 550px; box-shadow: 0 0 50px rgba(0,0,0,1); color: #fff; text-align: center; display: flex; flex-direction: column; animation: popIn 0.5s ease-out;">
    
    <!-- Game Header -->
    <div id="quiz-header" style="background: #050505; padding: 20px; border-bottom: 2px solid var(--monster-green); display: flex; flex-direction: column; align-items: center; gap: 15px;">
        <div class="oxxy-portrait-container" style="width: 100px; height: 100px; position: relative;">
            <img id="oxxy-game-face" src="IMG/oxyfun.png" style="width: 100%; height: 100%; object-fit: cover; border: 3px solid var(--monster-green); filter: grayscale(100%) brightness(1.3); box-shadow: 0 0 20px var(--monster-green-dark);">
        </div>
        <div id="lives-container" style="display: flex; gap: 10px;">
            <img src="IMG/serdce.png" class="heart-icon" id="heart-1" style="width: 30px; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(100%);">
            <img src="IMG/serdce.png" class="heart-icon" id="heart-2" style="width: 30px; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(100%);">
            <img src="IMG/serdce.png" class="heart-icon" id="heart-3" style="width: 30px; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(100%);">
        </div>
        <div style="font-size: 14px; color: var(--monster-green); font-family: var(--font-head); background: #000; padding: 5px 15px; border: 2px solid var(--monster-green); letter-spacing: 1px;"><span data-i18n="quiz_question">PHASE</span>: <span id="question-counter">1</span>/27</div>
    </div>

    <!-- Question Area -->
    <div id="quiz-content" style="padding: 25px; flex-grow: 1; display: flex; flex-direction: column; justify-content: center; background: #000;">
        <div class="lyrics-box" style="background: #050505; padding: 20px; border: 2px solid #222; margin-bottom: 25px; position: relative;">
            <div class="tech-corner top-left" style="border-width: 1px;"></div>
            <div class="tech-corner bottom-right" style="border-width: 1px;"></div>
            <p id="quiz-lyrics" style="font-family: var(--font-head); font-size: 18px; line-height: 1.4; white-space: pre-wrap; color: #fff; text-shadow: 0 0 5px rgba(255,255,255,0.2);">
                "CORRUPTED BYTES..."
            </p>
        </div>

        <div id="quiz-options" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <!-- Options injected by JS -->
        </div>
    </div>

    <!-- Start Screen -->
    <div id="quiz-start-screen" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.95); display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 20; padding: 20px;">
        <div style="background: #000; color: #fff; padding: 30px; border: 3px solid var(--monster-green); max-width: 450px; width: 100%; box-shadow: 0 0 40px var(--monster-green-dark); text-align: left; transform: rotate(-1deg);">
            <h1 style="font-size: 32px; margin-bottom: 20px; text-transform: uppercase; border-bottom: 4px solid var(--monster-green); padding-bottom: 8px; line-height: 1; font-family: var(--font-head); color: var(--monster-green);" data-i18n="quiz_header">SONIC_XT_LOAD</h1>
            
            <div style="margin-bottom: 25px; font-size: 13px; font-family: var(--font-head); color: #888; letter-spacing: 1px;">
                <p style="margin-bottom: 10px; color: #fff;" data-i18n="quiz_rule_1">> DECRYPT 27 FREQUENCIES</p>
                <p style="margin-bottom: 10px;" data-i18n="quiz_rule_2">> NORMAL_BOOT: 3 NODES 🔋🔋🔋</p>
                <p style="margin-bottom: 10px; color: #ff0000;" data-i18n="quiz_rule_3">> HARDCORE_BOOT: 1 NODE 📛</p>
            </div>

            <div style="display: flex; gap: 15px; justify-content: center;">
                <button class="btn-retro" onclick="startMusicQuiz('normal')" style="padding: 12px 30px; font-size: 12px;">INITIALIZE_N</button>
                <button class="btn-retro" onclick="startMusicQuiz('hard')" style="border-color: #ff0000; color: #ff0000; padding: 12px 30px; font-size: 12px;">INITIALIZE_H</button>
            </div>
        </div>
    </div>

    <!-- End Screen -->
    <div id="quiz-end-screen" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.95); display: none; flex-direction: column; align-items: center; justify-content: center; z-index: 30; padding: 30px;">
        <img id="end-screen-img" src="img/oxysad.png" style="width: 200px; height: 200px; object-fit: cover; border: 4px solid var(--monster-green); margin-bottom: 30px; filter: grayscale(100%);">
        <h1 id="end-title" style="font-size: 60px; color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green-dark); margin-bottom: 15px; font-family: var(--font-head); text-transform: uppercase;">LINK_TERMINATED</h1>
        <p id="end-message" style="font-size: 18px; color: #555; margin-bottom: 40px; letter-spacing: 3px; text-transform: uppercase;">SIGNAL STRENGTH: 0%</p>
        
        <div id="quiz-prize-section" style="display: none; flex-direction: column; align-items: center; margin-bottom: 40px; background: #000; padding: 15px 45px; border: 2px solid var(--monster-green); transform: rotate(2deg); box-shadow: 0 0 20px var(--monster-green);">
            <p style="color: #fff; font-size: 20px; font-weight: bold; margin: 0; letter-spacing: 5px;">DECRYPTED_NODE:</p>
            <div id="quiz-prize-digit" style="font-size: 80px; color: var(--monster-green); line-height: 1; animation: pulse 1s infinite alternate;">7</div>
        </div>

        <button class="btn-retro" onclick="showQuizStart()" style="padding: 15px 50px;">RE-SYNC SIGNAL</button>
    </div>
</div>
`;
