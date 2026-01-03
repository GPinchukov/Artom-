window.siteSections = window.siteSections || {};
window.siteSections['home'] = `
<div class="box">
    <div class="box-header" style="font-size: 22px;">⚡ SYSTEM STATUS: ACTIVE</div>
    <div class="box-body" style="padding: 0; background: #000;">
        <div style="display: flex; flex-direction: column;">
            
            <!-- Aggressive Rules Section -->
            <div style="padding: 25px; background: linear-gradient(135deg, #0a0a0a 0%, #000 100%); border-bottom: 2px solid #1a1a1a; position: relative;">
                <div class="tech-corner top-right"></div>
                <h3 style="color: var(--monster-green); font-family: var(--font-head); font-size: 22px; margin: 0 0 15px 0; text-shadow: 0 0 10px var(--monster-green);">☣️ PROTOCOL RULES</h3>
                <ul style="color: #888; font-size: 11px; margin: 0; padding-left: 20px; line-height: 1.8; list-style-type: '>> ';">
                    <li>Play fair, have fun, and respect other players!</li>
                    <li>Reach the goal of <span style="color: #fff; font-weight: bold; background: var(--monster-green-dark); padding: 0 5px;">27 POINTS</span> in any game.</li>
                    <li>Each victory earns you a decrypted letter. Collect 3 letters (Bird -> Jump -> Quiz).</li>
                    <li>Access the <span style="color: var(--monster-green); font-weight: bold;">Standard Safe</span> or the <span style="color: #ff0000; font-weight: bold; display:none;">HARD Safe</span> (Strictly Green/Black).</li>
                    <li>Hard mode is for true legends—expect extreme interference!</li>
                </ul>
            </div>
            
            <!-- Featured Section (Industrial Style) -->
            <div style="padding: 25px; display: flex; gap: 20px; align-items: center; border-bottom: 2px solid #1a1a1a; background: #050505; position: relative; overflow: hidden;">
                <div style="position: absolute; width: 200%; height: 100%; top: 0; left: -50%; background: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(57, 255, 20, 0.02) 10px, rgba(57, 255, 20, 0.02) 20px); pointer-events: none;"></div>
                
                <div style="position: relative; z-index: 1;">
                    <div style="width: 120px; height: 120px; background: #000; border: 4px solid var(--monster-green); box-shadow: 0 0 20px var(--monster-green-dark); display: flex; align-items: center; justify-content: center; transform: rotate(5deg);">
                        <img src="IMG/bird.png" style="width: 80px; filter: drop-shadow(0 0 10px var(--monster-green)) grayscale(100%); transition: 0.3s;" onmouseover="this.style.filter='drop-shadow(0 0 15px var(--monster-green)) grayscale(0%)'" onmouseout="this.style.filter='drop-shadow(0 0 10px var(--monster-green)) grayscale(100%)'">
                    </div>
                </div>
                <div style="position: relative; z-index: 1;">
                    <h2 style="font-family: var(--font-head); color: #fff; text-shadow: 0 0 20px var(--monster-green); font-size: 30px; margin: 0; text-transform: uppercase;">UNLEASH THE BEAST</h2>
                    <p style="font-weight: bold; margin-top: 8px; color: var(--monster-green); text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Bird Game: Corrupted Edition</p>
                    <button class="btn-retro" style="margin-top: 15px; padding: 12px 30px; font-size: 11px;" onclick="loadContent('birdgame')">INITIATE GAME</button>
                </div>
            </div>
 
            <!-- Secondary Grid -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; background: #111; gap: 1px;">
                <div style="background: #000; padding: 25px; display: flex; gap: 15px; border-right: 1px solid #1a1a1a; position: relative;">
                    <div class="tech-corner bottom-left"></div>
                    <div>
                         <img src="IMG/jumpman.png" style="width: 60px; height: 60px; border: 2px solid var(--monster-green); background: #0a0a0a; filter: grayscale(100%);">
                    </div>
                    <div>
                        <h4 style="margin: 0; color: #fff; font-family: var(--font-head); font-size: 18px; letter-spacing: 1px;">JUMP_PROX</h4>
                        <p style="font-size: 10px; margin: 8px 0; color: #555;">Vertical movement simulation.</p>
                        <button class="btn-retro" style="font-size: 9px; padding: 6px 15px;" onclick="loadContent('jumpman')">START</button>
                    </div>
                </div>
                <div style="background: #000; padding: 25px; display: flex; gap: 15px; position: relative;">
                    <div class="tech-corner bottom-right"></div>
                    <img src="IMG/serdce.png" style="width: 60px; height: 60px; border: 2px solid var(--monster-green); object-fit: cover; filter: grayscale(100%);">
                    <div>
                        <h4 style="margin: 0; color: #fff; font-family: var(--font-head); font-size: 18px; letter-spacing: 1px;">SONIC_QUIZ</h4>
                        <p style="font-size: 10px; margin: 8px 0; color: #555;">Audio frequency decryption.</p>
                        <button class="btn-retro" style="font-size: 9px; padding: 6px 15px;" onclick="loadContent('music')">INITIATE</button>
                    </div>
                </div>
            </div>
 
        </div>
    </div>
</div>
`;
