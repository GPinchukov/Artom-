window.siteSections = window.siteSections || {};
window.siteSections['birdgame'] = `
<div class="box" style="max-width: 800px; margin: 0 auto 30px auto; border-radius: 0; border: 2px solid var(--monster-green); background: #000; display: flex; align-items: center; gap: 15px; padding: 15px 30px; box-shadow: 0 0 30px rgba(57, 255, 20, 0.2);">
    <div class="tech-corner top-left"></div>
    <img src="IMG/bird.png" style="width: 60px; height: auto; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(50%);">
    <div>
        <h2 style="font-family: var(--font-head); font-size: 32px; color: #fff; text-shadow: 0 0 15px var(--monster-green); margin: 0; text-transform: uppercase; font-style: italic; letter-spacing: -1px;">AVIARY_CORRUPTION</h2>
        <div style="background: var(--monster-green); color: #000; padding: 2px 10px; font-weight: bold; display: inline-block; font-size: 12px; letter-spacing: 1px; margin-top: 5px;">TARGET: 27</div>
    </div>
</div>

<div class="game-container"
    style="position: relative; width: 100%; max-width: 800px; margin: 0 auto; background: #000; border: 4px solid #1a1a1a; border-radius: 0; overflow: hidden; height: 400px; box-shadow: 0 0 50px rgba(0,0,0,1);">
    <div class="tech-corner bottom-right"></div>
    <!-- Scanline overlay for game -->
    <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.005), rgba(0, 255, 0, 0.005), rgba(0, 0, 255, 0.005)); background-size: 100% 2px, 2px 100%; pointer-events: none; z-index: 5;"></div>
    
    <canvas id="birdCanvas" width="800" height="400" style="display: block; width: 100%; height: 100%; object-fit: contain; background: #050505;"></canvas>
    
    <div id="game-overlay"
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.95); color: #fff; font-family: var(--font-head); display: none; z-index: 10; border: 6px solid var(--monster-green-dark);">
        <h2 id="game-status" style="font-size: 40px; margin-bottom: 15px; color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green-dark); text-transform: uppercase;" data-i18n="game_over">CONNECTION LOST</h2>
        
        <!-- Prize Section -->
        <div id="bird-prize-container" style="display: none; align-items: center; gap: 15px; margin-bottom: 20px; background: #000; padding: 10px 25px; border: 2px solid var(--monster-green); box-shadow: 0 0 30px var(--monster-green-dark);">
            <p style="font-size: 18px; color: #fff; margin: 0; font-weight: bold; letter-spacing: 2px;">DECRYPTED:</p>
            <div id="victory-letter" style="font-size: 50px; color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green); line-height: 1; animation: pulse 1s infinite alternate;">Q</div>
        </div>

        <p id="game-score-result" style="font-size: 20px; margin-bottom: 20px; background: #000; color: #fff; padding: 8px 30px; border: 1px solid #333; letter-spacing: 3px;"><span data-i18n="score">SCORE</span>: <span id="final-score-val" style="color: var(--monster-green)">0</span></p>
        
        <div style="display: flex; gap: 15px; flex-wrap: wrap; justify-content: center;">
            <button class="btn-retro" onclick="startBirdGame()" style="padding: 10px 25px; font-size: 12px;">REBOOT SYSTEM</button>
            <button class="btn-retro" onclick="resetBirdMenu()" style="border-color: #333; color: #555; padding: 10px 20px; font-size: 12px;">ABORT</button>
        </div>
    </div>

    <div id="game-start-screen"
        style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0, 0, 0, 0.9); color: #fff; font-family: var(--font-head); z-index: 10;">
        <h2 style="font-size: 40px; color: var(--monster-green); text-shadow: 0 0 20px var(--monster-green-dark); text-transform: uppercase;" data-i18n="game_start">BIRD_XT_v2.0</h2>
        <p style="font-size: 11px; color: #555; margin-bottom: 30px; letter-spacing: 3px; text-transform: uppercase;">[ SCANNING FOR BIOLOGICALS ]</p>
        
        <div style="display: flex; gap: 20px;">
            <button class="btn-retro" onclick="setBirdMode('normal'); startBirdGame()" style="padding: 12px 30px; font-size: 12px;">NORMAL_BOOT</button>
            <button class="btn-retro" onclick="setBirdMode('hard'); startBirdGame()" style="border-color: #ff0000; color: #ff0000; padding: 12px 30px; font-size: 12px;">HARDCORE_BOOT</button>
        </div>
    </div>
</div>
`;
