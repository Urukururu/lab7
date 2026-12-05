const answers = [
    "Yes",
    "No",
    "Maybe",
    "Very doubtful",
    "Ask again later",
    "Without a doubt"
];

if (!document.getElementById('themeBtn')) {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'themeBtn';
    themeBtn.innerText = '🌙 Theme';
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        themeBtn.innerText = document.body.classList.contains('dark') ? '☀️ Theme' : '🌙 Theme';
    });
    document.body.appendChild(themeBtn);
}

const appContainer = document.createElement('div');
appContainer.className = 'magic-app';

const questionInput = document.createElement('input');
questionInput.type = 'text';
questionInput.className = 'magic-input';
questionInput.placeholder = 'Чи буде завтра MANGO?';
const magicBall = document.createElement('div');
magicBall.style.position = 'relative';
magicBall.style.width = '300px';
magicBall.style.height = '300px';
magicBall.style.borderRadius = '50%';
magicBall.style.background = 'radial-gradient(circle at 100px 100px, #ffffff, #6600cc, #000000)';
magicBall.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.5)';
magicBall.style.display = 'flex';
magicBall.style.alignItems = 'center';
magicBall.style.justifyContent = 'center';
magicBall.style.cursor = 'pointer';
magicBall.style.transition = 'transform 0.1s ease-in-out';

const answerText = document.createElement('div');
answerText.style.color = '#ffffff';
answerText.style.fontSize = '32px';
answerText.style.fontWeight = 'bold';
answerText.style.textShadow = '0 0 10px #ff00ff, 0 0 20px #ff00ff';
answerText.innerText = '';

const style = document.createElement('style');
style.innerHTML = `
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    :root {
        --bg-page: #f3f4f6;
        --bg-card: #ffffff;
        --bg-player: #f9fafb;
        --border-player: #e5e7eb;
        --text-main: #111827;
        --text-muted: #4b5563;
        --accent: #2563eb;
        --shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    }

    body.dark {
        --bg-page: #0f172a;
        --bg-card: #1e293b;
        --bg-player: #0f172a;
        --border-player: #334155;
        --text-main: #f8fafc;
        --text-muted: #94a3b8;
        --accent: #3b82f6;
        --shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
    }

    body {
        font-family: Verdana, Geneva, Tahoma, sans-serif;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: var(--bg-page);
        color: var(--text-main);
        transition: background-color 0.2s ease, color 0.2s ease;
    }

    .magic-app {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        padding: 28px 32px;
        background-color: var(--bg-card);
        border: 1px solid var(--border-player);
        border-radius: 16px;
        box-shadow: var(--shadow);
        transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .magic-input {
        width: 350px;
        max-width: 100%;
        padding: 14px 20px;
        font-family: inherit;
        font-size: 16px;
        text-align: center;
        border-radius: 12px;
        border: 1px solid var(--border-player);
        background-color: var(--bg-player);
        color: var(--text-main);
        outline: none;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }

    .magic-input::placeholder {
        color: var(--text-muted);
    }

    .magic-input:focus {
        border-color: var(--accent);
    }

    #themeBtn {
        position: absolute;
        right: 20px;
        top: 20px;
        padding: 10px 18px;
        font-family: inherit;
        font-size: 14px;
        font-weight: 700;
        border-radius: 8px;
        cursor: pointer;
        background-color: var(--bg-card);
        color: var(--text-main);
        border: 1px solid var(--border-player);
        box-shadow: var(--shadow);
    }

    @media (max-width: 600px) {
        .magic-app {
            width: 100%;
            max-width: 360px;
            gap: 20px;
            padding: 20px;
        }

        .magic-input {
            width: 100%;
        }
    }

    @keyframes steamFade {
        0% { transform: translateY(0) scale(1); opacity: 0.8; }
        100% { transform: translateY(-150px) scale(3); opacity: 0; }
    }
    .steam-particle {
        position: absolute;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0) 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: steamFade 1.5s ease-out forwards;
    }
`;

magicBall.appendChild(answerText);
appContainer.appendChild(questionInput);
appContainer.appendChild(magicBall);
document.body.appendChild(appContainer);
document.head.appendChild(style);

function createSteamEffect() {
    const particleCount = 300;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'steam-particle';
        const size = Math.random() * 30 + 20;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        const leftPos = Math.random() * 200 + 50;
        const topPos = Math.random() * 100 + 100;

        particle.style.left = `${leftPos}px`;
        particle.style.top = `${topPos}px`;
        particle.style.animationDelay = `${Math.random() * 0.3}s`;
        magicBall.appendChild(particle);
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

function getAnswer() {
    const question = questionInput.value.trim();
    if (question === '') {
        answerText.innerText = 'Where question?';
        answerText.style.fontSize = '30px';
        return;
    }
    if (!question.endsWith('?')) {
        answerText.innerText = 'Where "?"';
        answerText.style.fontSize = '24px';
        return;
    }

    magicBall.style.transform = 'scale(0.95)';
    setTimeout(() => magicBall.style.transform = 'scale(1)', 100);
    createSteamEffect();
    const randomIndex = Math.floor(Math.random() * answers.length);
    answerText.innerText = answers[randomIndex];
    answerText.style.fontSize = '32px';
}

magicBall.addEventListener('click', getAnswer);