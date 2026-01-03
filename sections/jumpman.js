window.siteSections = window.siteSections || {};
window.siteSections['jumpman'] = `
<div class="box" style="max-width: 800px; margin: 0 auto 30px auto; border-radius: 0; border: 2px solid var(--monster-green); background: #000; display: flex; align-items: center; gap: 15px; padding: 15px 30px; box-shadow: 0 0 30px rgba(57, 255, 20, 0.2);">
    <div class="tech-corner top-right"></div>
    <img src="IMG/jumpman.png" style="width: 60px; height: auto; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(100%);">
    <div>
        <h2 style="font-family: var(--font-head); font-size: 32px; color: #fff; text-shadow: 0 0 15px var(--monster-green); margin: 0; text-transform: uppercase; font-style: italic; letter-spacing: -1px;">KINETIC_CORRUPTION</h2>
        <div style="background: var(--monster-green-dark); color: #fff; padding: 2px 10px; font-weight: bold; display: inline-block; font-size: 12px; letter-spacing: 1px; margin-top: 5px;">ALTITUDE: 27</div>
    </div>
</div>

<div class="game-container"
    style="position: relative; width: 100%; max-width: 800px; margin: 0 auto; background: #000; border: 4px solid #1a1a1a; border-radius: 0; overflow: hidden; height: 350px; box-shadow: 0 0 50px rgba(0,0,0,1);">
    <div class="tech-corner bottom-left"></div>
    
    <canvas id="jumpCanvas" width="800" height="350" style="display: block; width: 100%; height: 100%; background: #020202;"></canvas>
    
    <!-- Giant Cactus Jumpscare -->
    <img id="cactus-jumpscare" src="IMG/cactus.png" style="position: absolute; bottom: -200px; left: 50%; width: 180px; transform: translateX(-50%); display: none; z-index: 5; pointer-events: none; transition: bottom 0.2s ease-out; filter: grayscale(100%) brightness(1.5);">

    <!-- Overlay -->
    <div id="jump-overlay"
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.95); color: #fff; font-family: var(--font-head); display: none; z-index: 10; border: 6px solid var(--monster-green-dark);">
        <h2 id="jump-status" style="font-size: 40px; margin: 0 0 15px 0; color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green-dark); text-transform: uppercase;" data-i18n="game_over">SYSTEM HALTED</h2>
        
        <!-- Prize Section -->
        <div id="jump-prize-container" style="display: none; align-items: center; gap: 15px; margin-bottom: 20px; background: #000; padding: 8px 25px; border: 2px solid var(--monster-green); box-shadow: 0 0 20px var(--monster-green-dark);">
            <p style="font-size: 16px; color: #fff; margin: 0; font-weight: bold; letter-spacing: 2px;">FRAGMENT:</p>
            <div id="jump-victory-letter" style="font-size: 45px; color: var(--monster-green); text-shadow: 0 0 15px var(--monster-green); line-height: 1; animation: pop 1s infinite alternate;">J</div>
        </div>

        <p id="jump-score-result" style="font-size: 20px; margin-bottom: 20px; background: #000; color: var(--monster-green); padding: 5px 25px; border: 1px solid #333;"><span data-i18n="score">ACCUMULATION</span>: <span id="jump-score-result-val">0</span></p>
        
        <div style="display: flex; gap: 15px; justify-content: center; position: relative; z-index: 10001;">
            <button class="btn-retro" onclick="startJumpGame()" style="padding: 10px 25px; font-size: 12px;">RE-INITIALIZE</button>
            <button class="btn-retro" onclick="resetJumpMenu()" style="border-color: #333; color: #555; padding: 10px 20px; font-size: 12px;">DISCONNECT</button>
        </div>
    </div>

    <!-- Start Screen -->
    <div id="jump-start-screen"
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.9); color: #fff; font-family: var(--font-head); z-index: 10; padding: 20px;">
        <h2 style="font-size: 40px; color: var(--monster-green); text-shadow: 0 0 15px var(--monster-green-dark); text-transform: uppercase; margin: 0 0 10px 0;" data-i18n="jump_title">KINETIC_XT</h2>
        <p style="font-size: 11px; color: #555; letter-spacing: 3px; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 30px; text-transform: uppercase;" data-i18n="jump_desc">[ NEURAL LINK ESTABLISHED ]</p>
        
        <div style="display: flex; gap: 20px;">
            <button class="btn-retro" onclick="setJumpMode('normal'); startJumpGame()" style="padding: 12px 30px; font-size: 12px;">SECURE_BOOT</button>
            <button class="btn-retro" onclick="setJumpMode('hard'); startJumpGame()" style="border-color: #ff0000; color: #ff0000; padding: 12px 30px; font-size: 12px;">UNSAFE_BOOT</button>
        </div>
    </div>
</div>
`;
