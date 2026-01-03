// Oxxxymiron Music Quiz Logic - Refactored
// Full Data Set 

const ALL_SONGS = [
    "Город под подошвой", "Где нас нет", "Полигон", "Фата Моргана", "Пора возвращаться домой",
    "До зимы", "Хоп-механика", "Башня из слоновой кости", "Слово мэра", "Накануне",
    "Переплетено", "Безумие", "Девочка Пиздец", "Колыбельная", "Тентакли", "Ойда",
    "Организация", "Неваляшка", "Детектор лжи", "Как мои дела", "Кто убил Марка",
    "Окно в Париж", "Кем ты стал", "Лига опасного интернета", "23 февраля", "Нон фикшен",
    "Дрейдл", "Мы все умрём", "Рашен роуд рейдж", "Чувствую", "OXXXYMIRON", "Йети и дети",
    "Сага об орлах и канарейках", "Путь", "Operation Payback", "В тихом омуте", "Шалом",
    "Я хейтер", "Лондон против всех", "Так как есть", "Мысли пачкают мозги", "G.O.D.",
    "Special Delivery", "Дегенеративное искусство", "East London", "Мой менталитет",
    "Чёртово колесо", "Нет связи", "Vasco da Gama", "В стране женщин", "Ходят слухи",
    "Не говори ни слова", "Тайные желания", "День физкультурника", "Bukkake", "Ящик фокусника",
    "Последний звонок", "Hangover", "Песенка Гремлина", "Волапюк", "Восточный Мордор",
    "В бульбуляторе", "Цифры и цвета", "Крокодиловы слезы", "Жук в муравейнике", "Пролив Дрейка",
    "Признаки жизни", "Не от мира сего", "Дежавю", "До сих пор MC", "Мох", "Семейный альбом",
    "Приключения", "Хитиновый покров", "Ultima Thule", "Darkside", "Прадчерица кочевряжится",
    "Афтеparty", "Johnyboy", "МГМНТ 2", "Tribe for Jahna Sebastian", "Лондонград", "На куски",
    "CCTV", "Al Ogon", "4то такое биф", "16 Bars", "Russky Cockney", "Красота и уродство",
    "Празднуй", "Грязь", "Рецензия", "Африканские бусы", "Эминем", "Тень", "Спонтанное самовозгорание",
    "Биполярочка", "RAIN"
];

const REAL_QUESTIONS = [
    { l: "Вам бы только киноплёнки, Канны, громкие спектакли\nА в моей каморке по полкам иконки и пентакли", s: "Тентакли" },
    { l: "Бронзовый загар, золотой песок\nСеребряный век, платиновый счёт", s: "Как мои дела" },
    { l: "Знаешь, чувство, будто забуксовал\nГде-то свернул не туда, и путь стал замысловат", s: "Кто убил Марка" },
    { l: "«Строгача!» «Как вышел, и каждое лето квасит»\n«Сожалеем, но у нас всё так же нет вакансий»", s: "Где нас нет" },
    { l: "Как же Астана похорошела при\nНур-Султане, кстати, реквизиты в описании", s: "Окно в Париж" },
    { l: "Я — дитя бетонной коробки\nС лифтом, где нужно тянуться до кнопки", s: "Девочка Пиздец" },
    { l: "Горький дым, чей-то полигон\nСколько от балды в этом ущелье полегло", s: "Полигон" },
    { l: "Глаза у нимф пусты. Все бухают, эго набухает, как лимфоузлы\nВот за этим ты шел к Олимпу? Стыд", s: "Кем ты стал" },
    { l: "И да, мы ссым, каждый ссыт, страх и солипсизм\nНо назло миру мы взлетим среди суеты", s: "Башня из слоновой кости" },
    { l: "Вся картина мира тех, кто вашей давно противится, как секта\nВедь у всего не единый архитектор", s: "Переплетено" },
    { l: "Горный воздух, спорт и здоровье, курорт, игорный дом, двор торговый, фуд-корты", s: "Слово мэра" },
    { l: "И да, мой рэп — выебон, я чуть не сел за него, рэперы жмутся к маме\nИх вызывают на ковёр на поклон, хотя они не мусульмане", s: "Лига опасного интернета" },
    { l: "Да ладно, я стебусь, бро\nНе будь таким серьёзным, серьёзных часто ебут в рот", s: "Хоп-механика" },
    { l: "Что ещё нужно для счастья\nТы не занят и здоров, и на кармане есть налик", s: "23 февраля" },
    { l: "Эпиляция в зоне бикини\nЧистка в зоне оккупации\nНо только не отмыться в море\nСколько ни купаться им", s: "Ойда" },
    { l: "Химиотрассы вызывают припадки\nРесурсное проклятие на сырьевом придатке", s: "Нон фикшен" },
    { l: "Микро-чипы зашивают в девичьи угги\nВ посольстве США живёт Александр Гельевич Дугин", s: "Нон фикшен" },
    { l: "Здесь вечно будет стрёмно, пока в нём не грянет\nСудебно-тюремно-полицейская реформа", s: "Дрейдл" },
    { l: "Рэп спас мою жизнь, и не только J Dilla\nМаленький еврей в чёрном жанре — Боб Дилан", s: "Мы все умрём" },
    { l: "Пятой колонной прут мигалки\nВремя менять пятое колесо, но они закручивают гайки", s: "Рашен роуд рейдж" },
    { l: "Я — тот царь-самодур, Rosebud, Xanadu\nХошь сладкие сны? Кара-Кум, курагу?\nАрендуй тамаду, current mood — Барад-дур, ну-ка", s: "Чувствую" },
    { l: "Дягилев был нашим Канье в Париже\nУзок стал человек, я бы расширил", s: "Эминем" },
    { l: "Пишет кокетка с жопой крупной и крепкой\nНо с самооценкой хрупкой статуэтки", s: "Тень" },
    { l: "С белоснежных гор в девственный бор\nБедствия, мор, естественный отбор", s: "Красота и уродство" },
    { l: "Sick motherfucker, все мысли про злато\nВызвал такси — так прикатил инкассатор", s: "Празднуй" },
    { l: "Говорят: «Баттлы — мертвы», ну, да, пока я не баттлю\nРасслабились малясь, эпоха обнуляется, молясь\nО чистой прибыли, я — целебная грязь", s: "Грязь" },
    { l: "Рассказываем, как настолько долгожданный релиз\nОказался главным разочарованием жанра", s: "Рецензия" },
    { l: "Кто устарел, посмотрим в начале 32-го\nЯ возвращаю слово «село» в слово Барселона, bitch", s: "Африканские бусы" },
    { l: "Мы как дома внутри снежного шара\nТряхнуло слегка — моментально заносит", s: "Организация" },
    { l: "Мне… Мне не передать\nЧто в моей черепной коробке телепередач", s: "Признаки жизни" },
    { l: "Хитрый — невинных, а сильный — слабого\nМир изменил меня тихой сапою", s: "До зимы" },
    { l: "Падчерица кочевряжится\nПадчерица кочевряжится\nПадчерица кочевряжится\nПадчерица кочевряжится\nПадчерица кочевряжится", s: "Семейный альбом" },
    { l: "Это всё правда, я те зуб даю, бля буду\nВыведи на чистую воду, как обряд вуду", s: "ДЕТЕКТОР ЛЖИ" },
    { l: "Я ебу рэп, даже находясь в тени\nМой хуй крепкий, как хозяйственник (Похорошел)", s: "Мох" },
    { l: "Наш творец то ли хлопал ушами, то ли толком не шарил, и\nМы родились не в тот век, в холодной державе, не на том полушарии", s: "Неваляшка" },
    { l: "Я не просто баламут, хам\nЯ свой собственный Плутарх", s: "Восточный Мордор" },
    { l: "На мне крокодиловая кожа\nНа вас — кроксы и Lacoste, но мне рептилии дороже", s: "Приключения" },
    { l: "Люди проливают на стойку\nСидя в баре, настойку, выпивают, поскольку\nЗдесь не всякий принимает стойко\nТо, что ему никто никогда не скажет: «Постой-ка»", s: "Хитиновый покров" },
    { l: "Погода за окном ништяк, в восторге маринист\nЗемля — это плоский диск под колпаком дождя", s: "Ultima Thule" },
    { l: "Сколько было всего\nСкоко дыма, токо бы не видеть мира сего", s: "Не от мира сего" },
    { l: "Твоя мигрень — балаган\nТут больше четверти века набекрень голова", s: "Darkside" },
    { l: "Был до GreenPark'a, как Die Antwoord в ЮАР\nТы дал крен, как фрегат, я твоей маме дал хрен — агрегат", s: "Пролив Дрейка" },
    { l: "Год назад я сидел на скамейке в общественном парке\nНа углу Beckton и Barking", s: "Песенка Гремлина" }
];

const TRICK_QUESTIONS = [
    { l: "В моем стакане лед, но он не тает, как мои долги\nЯ вижу этот мир, но не вижу в нем ни зги", s: "Такой песни нет" },
    { l: "Эти улицы помнят нас молодыми и злыми\nНо теперь мы стали просто чужими", s: "Такой песни нет" },
    { l: "Ты ищешь смысл там, где его нет\nКак в пустой комнате искать выключатель и свет", s: "Такой песни нет" },
    { l: "Мой рэп — это код, но хакеры спят\nЯ взломал эту жизнь пять лет назад", s: "Такой песни нет" },
    { l: "Звезды падают вниз, как сбитые дроны\nМы короли, но потеряли свои короны", s: "Такой песни нет" },
    { l: "Время течет сквозь пальцы, как песок Сахары\nМы танцуем на углях, раздувая пожары", s: "Такой песни нет" },
    { l: "Я строил мосты, когда вы строили стены\nТеперь в моих венах застыли перемены", s: "Такой песни нет" },
    { l: "Город спит, но я слышу его дыхание\nЭто не жизнь, это просто выживание", s: "Такой песни нет" },
    { l: "В зеркале вижу врага, но он улыбается мне\nМы все сгорим в этом священном огне", s: "Такой песни нет" },
    { l: "Мои мысли — это птицы в клетке из ребер\nЯ дирижер, но оркестр давно уже помер", s: "Такой песни нет" },
    { l: "Забытые сны на пыльной полке сознания\nМы ждем конца света как первого свидания", s: "Такой песни нет" },
    { l: "Серый бетон впитал наши слезы и кровь\nМы убиваем друг друга, называя это любовь", s: "Такой песни нет" }
];

// Game State
let quizzCurrentMode = 'normal';
let quizLives = 3;
let quizScore = 0;
let quizQIndex = 0;
let currentQuestions = [];
let questionTimer = null;

// Initialization
function generateQuestions(mode) {
    let reals = [...REAL_QUESTIONS];
    let tricks = [...TRICK_QUESTIONS];

    // Sort random
    reals.sort(() => Math.random() - 0.5);
    tricks.sort(() => Math.random() - 0.5);

    let finalSet = [];

    if (mode === 'normal') {
        // 22 real + 5 tricks
        finalSet = [...reals.slice(0, 22), ...tricks.slice(0, 5)];
    } else {
        // 21 real (the rest) + 6 tricks
        // To ensure uniqueness from normal mode, usually we'd track used index.
        // But for simplicity in this stateless session, I'll just shuffle differently.
        // Or strictly:
        // Use Real [22..43] for Hard? But that leaves only 21 questions. 
        // 21 reals + 6 tricks = 27. Perfect.
        finalSet = [...reals.slice(22, 43), ...tricks.slice(5, 11)];
    }

    return finalSet.sort(() => Math.random() - 0.5);
}

function startMusicQuiz(mode) {
    quizzCurrentMode = mode;
    quizLives = (mode === 'hard') ? 1 : 3;
    quizScore = 0;
    quizQIndex = 0;

    currentQuestions = generateQuestions(mode);

    // Update UI elements
    document.getElementById('quiz-start-screen').style.display = 'none';
    document.getElementById('quiz-end-screen').style.display = 'none';
    document.getElementById('quiz-prize-section').style.display = 'none';

    updateLivesUI();
    loadQuestion();
}

function updateLivesUI() {
    let maxLives = (quizzCurrentMode === 'hard') ? 1 : 3;
    let livesContainer = document.getElementById('lives-container');
    livesContainer.innerHTML = ''; // Rebuild hearts

    for (let i = 1; i <= maxLives; i++) {
        let img = document.createElement('img');
        img.className = 'heart-icon';
        img.style.width = '30px';
        img.style.margin = '0 2px';
        // Logic: if i <= quizLives -> good, else bad
        if (i <= quizLives) {
            img.src = 'img/serdce.png';
        } else {
            img.src = 'img/serdcebad.png';
        }
        livesContainer.appendChild(img);
    }

    // Face Logic
    // If Hard Mode (1 life): 1=Fun, 0=Sad
    // If Normal Mode (3 lives): 3=Fun, 2=Mid, 1=Sad, 0=Sad

    let imgName = 'img/oxyfun.png';
    if (quizzCurrentMode === 'hard') {
        if (quizLives < 1) imgName = 'img/oxysad.png';
    } else {
        if (quizLives === 3) imgName = 'img/oxyfun.png';
        else if (quizLives === 2) imgName = 'img/oxymid.png';
        else imgName = 'img/oxysad.png';
    }

    let face = document.getElementById('oxxy-game-face');
    // let heroFace = document.getElementById('oxxy-face-hero'); // Removed to keep static heart
    if (face) face.src = imgName;
    // if (heroFace) heroFace.src = imgName; 
}

function loadQuestion() {
    // Check Win
    if (quizQIndex >= 27 || quizQIndex >= currentQuestions.length) {
        quizWin();
        return;
    }

    // Check Loss (Double check)
    if (quizLives <= 0) {
        quizGameOver();
        return;
    }

    let q = currentQuestions[quizQIndex];
    document.getElementById('quiz-lyrics').textContent = `"${q.l}"`;
    document.getElementById('question-counter').textContent = quizQIndex + 1;

    let optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    // Generate Options
    let opts = [];
    opts.push(q.s); // Correct answer

    // Add 5 random distractors
    let pool = ALL_SONGS.filter(s => s !== q.s);
    pool.sort(() => Math.random() - 0.5);

    // If Correct is "Такой песни нет", we just need 5 song names.
    // If Correct is a Song Name, we need 4 song names + "Такой песни нет"?
    // The user instruction: "будет вариант такой песни нет можешь иногда подмешивать в еральные вопросы"
    // So "Такой песни нет" should effectively ALWAYS be an option or randomly?
    // "create lines that don't exist and there will be an option 'no such song'".
    // For real questions, the answer is a song. Should "No such song" be a distractor?
    // User: "mix into real questions".
    // Strategy: Always 6 options. 
    // If Q is Trick: Answer "Такой песни нет" + 5 random songs.
    // If Q is Real: Answer SongName + "Такой песни нет" + 4 random songs.

    if (q.s === "Такой песни нет") {
        opts.push(...pool.slice(0, 5));
    } else {
        opts.push("Такой песни нет");
        opts.push(...pool.slice(0, 4));
    }

    opts.sort(() => Math.random() - 0.5);

    opts.forEach(opt => {
        let btn = document.createElement('button');
        btn.className = 'btn-retro';
        // Inline styles to prevent layout shift on click/hover
        btn.style.fontSize = '14px';
        btn.style.padding = '10px';
        btn.style.background = '#333';
        btn.style.color = '#fff';
        btn.style.border = '2px solid #555';
        btn.style.outline = 'none';
        btn.style.transform = 'none'; // Prevent scale
        btn.textContent = opt;

        btn.onclick = (e) => handleAnswer(e.target, opt, q.s);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(btn, selected, correct) {
    // Disable all buttons immediately
    let allBtns = document.getElementById('quiz-options').querySelectorAll('button');
    allBtns.forEach(b => b.disabled = true);

    if (selected === correct) {
        // Correct
        btn.style.background = 'green';
        btn.style.borderColor = '#0f0';
        quizScore++;

        setTimeout(() => {
            quizQIndex++;
            loadQuestion();
        }, 500); // 0.5s delay
    } else {
        // Wrong
        btn.style.background = 'red';
        btn.style.borderColor = '#f00';

        // Highlight correct if it exists
        allBtns.forEach(b => {
            if (b.textContent === correct) {
                b.style.background = 'green';
                b.style.borderColor = '#0f0';
            }
        });

        quizLives--;
        updateLivesUI();

        setTimeout(() => {
            if (quizLives <= 0) {
                quizGameOver();
            } else {
                quizQIndex++;
                loadQuestion();
            }
        }, 1000); // 1s delay to see correct answer
    }
}

function quizGameOver() {
    let endScreen = document.getElementById('quiz-end-screen');
    endScreen.style.display = 'flex';
    document.getElementById('end-title').textContent = window.getText ? window.getText('you_lost') : "YOU LOST";
    document.getElementById('end-title').setAttribute('data-i18n', 'you_lost');
    document.getElementById('end-title').style.color = "red";
    document.getElementById('end-message').textContent = window.getText ? window.getText('quiz_lost_msg') : "Oxxxymiron депортирован.";
    document.getElementById('end-message').setAttribute('data-i18n', 'quiz_lost_msg');
    document.getElementById('end-screen-img').src = "img/oxysad.png";
    document.getElementById('quiz-prize-section').style.display = 'none';
}

function quizWin() {
    let endScreen = document.getElementById('quiz-end-screen');
    endScreen.style.display = 'flex';
    document.getElementById('end-title').textContent = window.getText ? window.getText('you_win') : "YOU WIN!";
    document.getElementById('end-title').setAttribute('data-i18n', 'you_win');
    document.getElementById('end-title').style.color = "#00ff00";
    document.getElementById('end-message').textContent = window.getText ? window.getText('quiz_win_msg') : "Настоящий иноагент!";
    document.getElementById('end-message').setAttribute('data-i18n', 'quiz_win_msg');
    document.getElementById('end-screen-img').src = "img/oxyfun.png";

    let prize = quizzCurrentMode === 'hard' ? '8' : '7';
    document.getElementById('quiz-prize-section').style.display = 'flex';
    document.getElementById('quiz-prize-digit').textContent = prize;
}

// Global expose
window.startMusicQuiz = startMusicQuiz;
window.showQuizStart = function () {
    document.getElementById('quiz-start-screen').style.display = 'flex';
    document.getElementById('quiz-end-screen').style.display = 'none';
};
