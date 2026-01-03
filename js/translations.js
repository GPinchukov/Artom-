window.currentLanguage = 'en';

const translations = {
    en: {
        welcome: "Welcome to the coolest place on the web!",
        nav_home: "Home",
        nav_games: "Games",
        nav_music: "Music",
        nav_weblab: "Web Lab",
        nav_blab: "Blab",
        nav_yourworld: "Your World",
        nav_shop: "Shop",
        poll_header: "Daily Poll",
        poll_question: "What do you collect?",
        poll_stickers: "Stickers",
        poll_bugs: "Bugs",
        poll_cards: "Trading Cards",
        poll_lint: "Lint",
        poll_vote: "Vote!",
        login_header: "Log In",
        placeholder_nickname: "NickName",
        placeholder_password: "Password",
        login_btn: "Log In!",
        hero_text: "Fright Site! Click Here!",
        all_nick: "All Nick",
        more_nick: "More All Nick! »",
        snick_desc: "SNICK is back! Tune in Saturday nights @ 8!",
        go: "Go!",
        games: "Games",
        more_games: "More Games! »",
        spongebob_title: "Bikini Bottom or Bust",
        spongebob_desc: "SpongeBob needs your help!",
        weblab: "Web Lab",
        more_weblab: "More Web Lab! »",
        eliza_title: "Eliza's Animal Translator",
        eliza_desc: "Go ape (or cheetah or rhino)!",
        ad_header: "Advertisement",
        monster_title: "UNLEASH THE BEAST!",
        monster_subtitle: "Now in Finland!",
        monster_btn: "BUY NOW >",
        privacy: "Privacy Policy",
        shop: "Shop",
        back_to_top: "Back to Top",

        // Games Generic
        game_start: "Start Game",
        play_again: "Play Again",
        game_over: "Game Over",
        you_win: "You Win!",
        you_lost: "You Lost",
        score: "Score",
        prize: "Prize",
        back_menu: "Back to Menu",
        normal_mode: "Normal",
        hard_mode: "Hard",
        try_again: "Try Again",

        // Bird Game
        bird_title: "BIRD GAME",
        bird_goal: "GOAL: 27 PTS",
        bird_hard_desc: "HARD MODE: GAP 135",

        // Jump Man
        jump_title: "JUMP MAN",
        jump_goal: "GOAL: 27 PTS",
        jump_desc: "Avoid the cactus!",
        jump_insane: "INSANE SPEED",

        // Music Quiz
        quiz_title: "OXXXY-QUIZ",
        quiz_subtitle: "GUESS THE SONG BY LYRICS!",
        quiz_header: "GUESS THE TRACK",
        quiz_rule_1: "> 27 Questions to Win",
        quiz_rule_2: "> NORMAL: 3 Lives",
        quiz_rule_3: "> HARD: 1 Life",
        quiz_rule_4: "> BEWARE: Fake Lyrics!",
        quiz_question: "Question",
        quiz_lost_msg: "Oxxxymiron is very sad.",
        quiz_win_msg: "True Fan!",
        // Home Page
        mission_obj: "⚠ MISSION OBJECTIVE",
        listen_up: "LISTEN UP!",
        mission_desc: "Hidden across this website are SECRET LETTERS. You must play the games, explore the pages, and find them all to crack the code.",
        reward_label: "REWARD:",
        reward_desc: "UNLOCK THE SECRET HOLIDAY CARD & MYSTERY GIFT! 🎁",
        hall_fame: "★ HALL OF FAME ★",
        hall_desc: "PLAY THE GAMES. FIND THE LETTERS.",

        // Gravity Falls Quiz
        gravity_title: "GRAVITY FALLS QUIZ",
        gravity_subtitle: "WHICH CHARACTER ARE YOU?",
        gravity_start: "Start Quiz",
        gravity_q1: "What is your perfect weekend?",
        gravity_a1_1: "Reading mysteries",
        gravity_a1_2: "SCAM... I mean selling stuff",
        gravity_a1_3: "Eating snacks",
        gravity_a1_4: "Being weird",
        gravity_result_stan: "You are UNCLE STAN!",
        gravity_result_other: "You are SOOS!",

        // Gift Section
        gift_title: "SECRET GIFT VAULT",
        gift_lock_1: "LOCK #1 (Standard)",
        gift_lock_2: "LOCK #2 (Hardcore)",
        input_code: "ENTER 4-LETTER CODE",
        unlock_btn: "UNLOCK",
        loading_msg: "DECRYPTING... PLEASE WAIT...",
        gift_unlocked: "ACCESS GRANTED"
    },
    fi: {
        welcome: "Tervetuloa verkon siisteimpään paikkaan!",
        nav_home: "Koti",
        nav_games: "Pelit",
        nav_music: "Musiikki",
        nav_gravity: "Gravity Quiz",
        nav_gift: "Lahja",
        nav_weblab: "Web Lab",
        nav_blab: "Pulinat",
        nav_yourworld: "Sinun Maailma",
        nav_shop: "Kauppa",
        poll_header: "Päivän Äänestys",
        poll_question: "Mitä keräilet?",
        poll_stickers: "Tarroja",
        poll_bugs: "Ötököitä",
        poll_cards: "Keräilykortteja",
        poll_lint: "Nukkaa",
        poll_vote: "Äänestä!",
        login_header: "Kirjaudu",
        placeholder_nickname: "Nimimerkki",
        placeholder_password: "Salasana",
        login_btn: "Kirjaudu!",
        hero_text: "Tervetuloa Taiteen Upside Downiin!",

        // Home Page
        mission_obj: "⚠ TEHTÄVÄN TAVOITE",
        listen_up: "KUULKAA!",
        mission_desc: "Tälle verkkosivustolle on piilotettu SALAISIA KIRJAIMIA. Sinun täytyy pelata pelejä, tutkia sivuja ja löytää ne kaikki murtaaksesi koodin.",
        reward_label: "PALKINTO:",
        reward_desc: "AVAA SALAINEN LOMAKORTTI & MYSTEERILAHJA! 🎁",
        hall_fame: "★ HALL OF FAME ★",
        hall_desc: "PELAA PELEJÄ. LÖYDÄ KIRJAIMET.",

        // Gravity Falls Quiz
        gravity_title: "GRAVITY FALLS VISA",
        gravity_subtitle: "KUKA HAHMO OLET?",
        gravity_start: "Aloita Visa",
        gravity_q1: "Täydellinen viikonloppusi?",
        gravity_a1_1: "Mysteerien lukeminen",
        gravity_a1_2: "Huij... siis tavaran myynti",
        gravity_a1_3: "Välipalojen syöminen",
        gravity_a1_4: "Outoilu",
        gravity_result_stan: "Olet SETÄ STAN!",
        gravity_result_other: "Olet SOOS!",

        // Gift Section
        gift_title: "SALAINEN LAHJAHOLVI",
        gift_lock_1: "LUKKO #1 (Vakio)",
        gift_lock_2: "LUKKO #2 (Hardcore)",
        input_code: "SYÖTÄ 4-KIRJAIMINEN KOODI",
        unlock_btn: "AVAA",
        loading_msg: "PURETAAN SALAUSTA... ODOTA...",
        gift_unlocked: "PÄÄSY MYÖNNETTY"
    },
    ru: {
        welcome: "Добро пожаловать в самое крутое место в сети!",
        nav_home: "Главная",
        nav_games: "Игры",
        nav_music: "Музыка",
        nav_gravity: "Гравити Фолз",
        nav_gift: "Подарок",
        nav_weblab: "Веб Лаб",
        nav_blab: "Болталка",
        nav_yourworld: "Твой Мир",
        nav_shop: "Магазин",
        poll_header: "Опрос Дня",
        poll_question: "Что ты коллекционируешь?",
        poll_stickers: "Наклейки",
        poll_bugs: "Жуков",
        poll_cards: "Карточки",
        poll_lint: "Пыль",
        poll_vote: "Голосуй!",
        login_header: "Вход",
        placeholder_nickname: "Никнейм",
        placeholder_password: "Пароль",
        login_btn: "Войти!",
        hero_text: "Добро пожаловать в Изнанку Искусства!",

        // Home Page
        mission_obj: "⚠ ЦЕЛЬ МИССИИ",
        listen_up: "СЛУШАЙ СЮДА!",
        mission_desc: "На этом сайте спрятаны СЕКРЕТНЫЕ БУКВЫ. Проходи игры, ищи подсказки и собери код.",
        reward_label: "НАГРАДА:",
        reward_desc: "РАЗБЛОКИРУЙ СЕКРЕТНУЮ ОТКРЫТКУ И ПОДАРОК! 🎁",
        hall_fame: "★ ЗАЛ СЛАВЫ ★",
        hall_desc: "ИГРАЙ. ИЩИ БУКВЫ. ПОБЕЖДАЙ.",

        // Gravity Falls Quiz
        gravity_title: "ГРАВИТИ ФОЛЗ ТЕСТ",
        gravity_subtitle: "КТО ТЫ ИЗ ПЕРСОНАЖЕЙ?",
        gravity_start: "Начать Тест",
        gravity_q1: "Твой идеальный выходной?",
        gravity_a1_1: "Чтение тайн",
        gravity_a1_2: "ОБМ... Продажа сувениров",
        gravity_a1_3: "Поедание снеков",
        gravity_a1_4: "Быть странным",
        gravity_result_stan: "Ты ДЯДЯ СТЕН!",
        gravity_result_other: "Ты ЗУС!",

        // Gift Section
        gift_title: "СЕКРЕТНЫЙ ХРАНИЛИЩЕ",
        gift_lock_1: "ЗАМОК #1 (Обычный)",
        gift_lock_2: "ЗАМОК #2 (Хардкор)",
        input_code: "ВВЕДИ 4 СИМВОЛА",
        unlock_btn: "ОТКРЫТЬ",
        loading_msg: "ДЕШИФРОВКА... ЖДИТЕ...",
        gift_unlocked: "ДОСТУП РАЗРЕШЕН",

        all_nick: "Всё Nick",
        more_nick: "Больше Nick! »",
        snick_desc: "SNICK вернулся! Смотри по субботам в 8!",
        go: "Вперед!",
        games: "Игры",
        more_games: "Больше Игр! »",
        spongebob_title: "Бикини Боттом или Пропал",
        spongebob_desc: "Губке Бобу нужна твоя помощь!",
        weblab: "Веб Лаб",
        more_weblab: "Больше Веб Лаб! »",
        eliza_title: "Переводчик Животных Элизы",
        eliza_desc: "Одичай (или стань гепардом или носорогом)!",
        ad_header: "РЕКЛАМА (Advertisement)",
        monster_title: "ОСВОБОДИ ЗВЕРЯ!",
        monster_subtitle: "Теперь в Финляндии!",
        monster_btn: "КУПИТЬ СЕЙЧАС >",
        privacy: "Конфиденциальность",
        shop: "Магазин",
        back_to_top: "Наверх",

        // Games Generic
        game_start: "Начать Игру",
        play_again: "Играть Снова",
        game_over: "Игра Окончена",
        you_win: "Ты Победил!",
        you_lost: "Ты Проиграл",
        score: "Счет",
        prize: "Приз",
        back_menu: "В Меню",
        normal_mode: "Нормально",
        hard_mode: "Сложно",
        try_again: "Еще Раз",

        // Bird Game
        bird_title: "ПТИЧКА",
        bird_goal: "ЦЕЛЬ: 27 ОЧКОВ",
        bird_hard_desc: "СЛОЖНЫЙ РЕЖИМ: ЩЕЛЬ 135",

        // Jump Man
        jump_title: "ПРЫГУН",
        jump_goal: "ЦЕЛЬ: 27 ОЧКОВ",
        jump_desc: "Избегай кактусы!",
        jump_insane: "БЕЗУМНАЯ СКОРОСТЬ",

        // Music Quiz
        quiz_title: "OXXXY-ВИКТОРИНА",
        quiz_subtitle: "УГАДАЙ ТРЕК ПО ТЕКСТУ!",
        quiz_header: "УГАДАЙ ТРЕК",
        quiz_rule_1: "> 27 Вопросов для Победы",
        quiz_rule_2: "> НОРМАЛЬНО: 3 Жизни",
        quiz_rule_3: "> СЛОЖНО: 1 Жизнь",
        quiz_rule_4: "> ОСТОРОЖНО: Есть Фейк Текста!",
        quiz_question: "Вопрос",
        quiz_lost_msg: "Oxxxymiron депортирован.",
        quiz_win_msg: "Настоящий иноагент!"
    }
};

function setLanguage(lang) {
    if (!translations[lang]) return;
    window.currentLanguage = lang;

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

function getText(key) {
    const lang = window.currentLanguage || 'en';
    if (translations[lang] && translations[lang][key]) {
        return translations[lang][key];
    }
    return key; // Fallback to key if translation missing
}
