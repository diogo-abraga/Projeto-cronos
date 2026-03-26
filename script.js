// --- BANCO DE DADOS DAS ERAS ---
const gameDatabase = {
    "Pré-História": {
        intro: "As cavernas eram os primeiros álbuns de fotos da humanidade!",
        perguntas: [
            { q: "Como se chamavam as pinturas em cavernas?", a: ["Grafite", "Rupestres", "Óleo", "Digital"], c: "Rupestres", e: "Eram feitas com pigmentos naturais." },
            { q: "Modo de vida de quem não tem casa fixa:", a: ["Sedentário", "Nômade", "Turista", "Urbano"], c: "Nômade", e: "Eles viajavam atrás de comida." },
            { q: "Principal descoberta do Paleolítico:", a: ["Internet", "Roda", "Fogo", "Papel"], c: "Fogo", e: "O fogo mudou a alimentação e proteção." },
            { q: "Revolução que iniciou a agricultura:", a: ["Industrial", "Francesa", "Neolítica", "Verde"], c: "Neolítica", e: "O homem aprendeu a plantar." },
            { q: "Material das ferramentas dessa era:", a: ["Aço", "Plástico", "Pedra Lascada", "Bronze"], c: "Pedra Lascada", e: "Por isso o nome Idade da Pedra." }
        ]
    },
    "Idade Antiga": {
        intro: "O Egito Antigo durou mais que quase todas as outras eras!",
        perguntas: [
            { q: "Quem mandava no Egito?", a: ["Rei", "Presidente", "Faraó", "César"], c: "Faraó", e: "Eram vistos como deuses." },
            { q: "Onde nasceu a Democracia?", a: ["Roma", "Esparta", "Atenas", "Egito"], c: "Atenas", e: "O povo debatia na praça." },
            { q: "Língua oficial de Roma:", a: ["Inglês", "Latim", "Grego", "Italiano"], c: "Latim", e: "Deu origem ao Português." },
            { q: "Escrita dos Sumérios:", a: ["Alfabeto", "Emojis", "Cuneiforme", "Morse"], c: "Cuneiforme", e: "Feita em argila." },
            { q: "Rio principal do Egito:", a: ["Amazonas", "Nilo", "Tietê", "Ganges"], c: "Nilo", e: "Permitia a vida no deserto." }
        ]
    },
    "Idade Média": {
        intro: "Castelos e cavaleiros marcaram esta época.",
        perguntas: [
            { q: "Sistema econômico da época:", a: ["Capitalismo", "Feudalismo", "Escambo", "Socialismo"], c: "Feudalismo", e: "Baseado na posse de terras." },
            { q: "Principal instituição medieval:", a: ["Escola", "Igreja Católica", "Exército", "Prefeitura"], c: "Igreja Católica", e: "Detinha grande poder cultural." },
            { q: "Guerreiros dos feudos:", a: ["Ninjas", "Samurais", "Cavaleiros", "Soldados"], c: "Cavaleiros", e: "Seguiam códigos de honra." },
            { q: "Doença do século XIV:", a: ["Gripe", "Peste Negra", "Varíola", "Covid"], c: "Peste Negra", e: "Dizimou parte da Europa." },
            { q: "Expedições religiosas:", a: ["Cruzadas", "Navegações", "Guerras", "Missões"], c: "Cruzadas", e: "Tentavam retomar a Terra Santa." }
        ]
    },
    "Idade Moderna": {
        intro: "A era das grandes navegações e invenções.",
        perguntas: [
            { q: "Invenção de Gutenberg:", a: ["Internet", "Prensa", "Rádio", "TV"], c: "Prensa", e: "Ajudou a espalhar livros." },
            { q: "Movimento de Da Vinci:", a: ["Cubismo", "Barroco", "Renascimento", "Pop Art"], c: "Renascimento", e: "Valorizava a ciência e arte." },
            { q: "Chegou à América em 1492:", a: ["Cabral", "Colombo", "Vasco da Gama", "Magalhães"], c: "Colombo", e: "Financiado pela Espanha." },
            { q: "Teoria do Sol no centro:", a: ["Geocentrismo", "Heliocentrismo", "Terraplanismo", "Big Bang"], c: "Heliocentrismo", e: "Defendida por Galileu." },
            { q: "Iniciou a Reforma Protestante:", a: ["Lutero", "Papa", "Rei", "Calvino"], c: "Lutero", e: "Questionou a Igreja na Alemanha." }
        ]
    },
    "Idade Contemporânea": {
        intro: "A era das revoluções e da tecnologia.",
        perguntas: [
            { q: "Início desta era (1789):", a: ["Rev. Industrial", "Rev. Francesa", "Guerra Fria", "Queda do Muro"], c: "Rev. Francesa", e: "Fim do Absolutismo." },
            { q: "Invenção da Rev. Industrial:", a: ["Máquina a Vapor", "Espada", "Carruagem", "Arco"], c: "Máquina a Vapor", e: "Mudou a produção mundial." },
            { q: "Disputa EUA x URSS:", a: ["1ª Guerra", "2ª Guerra", "Guerra Fria", "Guerra do Golfo"], c: "Guerra Fria", e: "Disputa ideológica e espacial." },
            { q: "Queda do Muro de Berlim:", a: ["1945", "1989", "2000", "1991"], c: "1989", e: "Símbolo do fim da Guerra Fria." },
            { q: "Regime da Rev. Francesa:", a: ["Democracia", "Monarquia Absoluta", "Império", "Anarquia"], c: "Monarquia Absoluta", e: "Poder total nos Reis." }
        ]
    }
};

// --- VARIÁVEIS DE CONTROLE ---
let eras = Object.keys(gameDatabase);
let eraIdx = 0, questIdx = 0, score = 0, playerName = "", podeResponder = true;

// --- FUNÇÃO PARA EMBARALHAR (ALGORITMO FISHER-YATES) ---
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// --- LÓGICA DO JOGO ---

function startGame() {
    playerName = document.getElementById('player-name-input').value.trim();
    if (!playerName) return alert("Viajante, digite seu nome!");

    // 1. Embaralha as Perguntas e Opções de cada Era
    eras.forEach(e => {
        shuffle(gameDatabase[e].perguntas); // Embaralha ordem das perguntas
        gameDatabase[e].perguntas.forEach(p => shuffle(p.a)); // Embaralha as opções (A,B,C,D)
    });

    document.getElementById('start-screen').classList.add('hidden');
    const introOverlay = document.getElementById('intro-portal-overlay');
    document.getElementById('welcome-message').innerText = `BEM-VINDO, ${playerName.toUpperCase()}!`;
    
    introOverlay.classList.remove('hidden');

    setTimeout(() => {
        document.querySelectorAll('.content-wrapper, #game-ui').forEach(el => el.classList.remove('hidden'));
        document.querySelector('.user-badge').innerText = `VIAJANTE: ${playerName}`;
        render();
        setTimeout(() => introOverlay.classList.add('hidden'), 7000);
    }, 4000);
}

function render() {
    podeResponder = false;
    const eraNome = eras[eraIdx];
    const dadosEra = gameDatabase[eraNome];
    const p = dadosEra.perguntas[questIdx];
    
    // Atualiza os textos da interface
    document.getElementById('era-label').innerText = `ERA: ${eraNome}`;
    document.getElementById('era-title').innerText = eraNome;
    document.getElementById('question-text').innerText = p.q;
    document.getElementById('guide-text').innerText = questIdx === 0 ? dadosEra.intro : "Parabêns!!!! Sicronize a próxima Era";
    
    // Mostra a área da pergunta e esconde o feedback
    document.getElementById('question-area').classList.remove('hidden');
    document.getElementById('feedback-area').classList.add('hidden');

    const grid = document.getElementById('options-grid');
    grid.innerHTML = ""; // Limpa os botões anteriores
    
    // Cria os botões das alternativas embaralhadas
    p.a.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => { if(podeResponder) verify(opt, p.c, p.e); };
        grid.appendChild(btn);
    });

    // Pequeno delay para evitar cliques acidentais
    setTimeout(() => { podeResponder = true; }, 800);
}

function verify(escolha, correta, explicacao) {
    const acerto = escolha === correta;

    document.getElementById('question-area').classList.add('hidden');
    document.getElementById('feedback-area').classList.remove('hidden');
    
    const feedbackTitle = document.getElementById('feedback-title');
    feedbackTitle.innerText = acerto ? "✅ SENSACIONAL!" : "❌ QUASE...";
    feedbackTitle.style.color = acerto ? "var(--success)" : "var(--error)";
    
    document.getElementById('feedback-explanation').innerText = explicacao;

    if(acerto) {
        score += 4; // 25 perguntas x 4 = 100%
        document.getElementById('knowledge-percent').innerText = score + "%";
        document.getElementById('xp-bar').style.width = score + "%";
    }
    
    document.getElementById('btn-next-action').innerText = questIdx === 4 ? "MUDAR DE ERA ➔" : "PRÓXIMA PERGUNTA ➔";
}

function nextStep() {
    questIdx++;
    if (questIdx < 5) {
        render();
    } else {
        eraIdx++;
        questIdx = 0;
        if (eraIdx < eras.length) {
            const transicao = document.getElementById('era-transition-overlay');
            transicao.classList.remove('hidden');
            setTimeout(() => {
                render();
                setTimeout(() => transicao.classList.add('hidden'), 2000);
            }, 3000);
        } else {
            // Tela de Finalização
            document.getElementById('quiz-card').innerHTML = `
                <h1 style="color:var(--gold); margin-bottom: 20px;">🏆 JORNADA COMPLETA!</h1>
                <p style="font-size: 18px; margin-bottom: 20px;">Parabéns, ${playerName}! A linha do tempo está segura.</p>
                <h2 style="color: var(--success); margin-bottom: 30px;">Sincronia Final: ${score}%</h2>
                <button onclick="location.reload()" style="background:var(--gold); color:black; width:100%">REINICIAR</button>
            `;
        }
    }
}
