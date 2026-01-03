console.log("MONSTER PORTAL - Logic Loaded");

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderSection('home');
});

// Primary Navigation Function
function selectTab(tabElement, sectionName) {
    if (!tabElement) return;

    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Add active class to clicked tab
    tabElement.classList.add('active');

    // Theme is now strictly Green
    document.documentElement.style.setProperty('--active-theme-color', 'var(--monster-green)');

    // Render the actual content
    renderSection(sectionName);
}

// Global accessor for onclicks like onclick="loadContent('birdgame')"
window.loadContent = function (sectionName) {
    const tabs = document.querySelectorAll('.tab');
    let foundTab = null;

    const tabMap = {
        'home': 0,
        'birdgame': 1,
        'jumpman': 2,
        'music': 3,
        'gift': 4
    };

    if (tabMap[sectionName] !== undefined) {
        foundTab = tabs[tabMap[sectionName]];
    }

    if (foundTab) {
        selectTab(foundTab, sectionName);
    } else {
        renderSection(sectionName);
    }
};

function renderSection(sectionName) {
    const contentContainer = document.getElementById('main-content-area');
    if (!contentContainer) return;

    // Toggle Sidebars: ONLY show on 'home'
    const sidebars = document.querySelectorAll('.sidebar-left, .sidebar-right');
    const mainGrid = document.querySelector('.main-grid');

    if (sectionName === 'home') {
        sidebars.forEach(s => s.style.display = 'block');
        if (mainGrid) mainGrid.style.gridTemplateColumns = '240px 1fr 220px';
    } else {
        sidebars.forEach(s => s.style.display = 'none');
        if (mainGrid) mainGrid.style.gridTemplateColumns = '1fr';
    }

    contentContainer.innerHTML = '';
    if (window.siteSections && window.siteSections[sectionName]) {
        contentContainer.innerHTML = window.siteSections[sectionName];
        if (typeof setLanguage === 'function' && window.currentLanguage) setLanguage(window.currentLanguage);
        if (sectionName === 'birdgame' && typeof resetBirdMenu === 'function') resetBirdMenu();
        if (sectionName === 'jumpman' && typeof resetJumpMenu === 'function') resetJumpMenu();
        contentContainer.scrollTop = 0;

        // Update weather if we are home
        if (sectionName === 'home') updateHelsinkiWeather();
    } else {
        contentContainer.innerHTML = `<div style="padding: 40px; text-align: center; background: #000; border: 2px solid var(--monster-green);">
            <h3 style="color: var(--monster-green); font-family: var(--font-head);">SECTION "${sectionName.toUpperCase()}" NOT FOUND</h3>
            <button class="btn-retro" onclick="loadContent('home')">RETURN_TO_ROOT</button>
        </div>`;
    }
}

function castVote() {
    const form = document.getElementById('poll-form');
    const thanks = document.getElementById('poll-thanks');
    if (!form || !thanks) return;

    form.style.display = 'none';
    thanks.style.display = 'block';
}

async function updateHelsinkiWeather() {
    const weatherEl = document.getElementById('weather-info');
    if (!weatherEl) return;
    try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=60.1695&longitude=24.9354&current_weather=true');
        const data = await response.json();
        if (data && data.current_weather) {
            const temp = Math.round(data.current_weather.temperature);
            weatherEl.innerHTML = `
                <div class="planet-container">
                    <div class="planet-ring"></div>
                    <div class="planet">
                        <div class="planet-surface"></div>
                    </div>
                </div>
                <p style="font-weight:bold; margin: 15px 0 5px; color: var(--monster-green); font-size: 13px; letter-spacing: 1px;">
                    HELSINKI_NODE
                </p>
                <p style="font-size: 24px; font-weight: bold; color: #fff; text-shadow: 0 0 10px var(--monster-green);">
                    ${temp}°C
                </p>
            `;
        }
    } catch (e) {
        weatherEl.innerHTML = `
            <div class="planet-container" style="filter: grayscale(100%) opacity(0.3);">
                <div class="planet"></div>
            </div>
            <p style="font-weight:bold; color: #444; font-size: 10px; margin-top: 10px; letter-spacing: 2px;">
                SIGNAL_LOST
            </p>
        `;
    }
}
