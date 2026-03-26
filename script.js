const gameDatabase = {
    "Pré-História (2,5 milhões a.C. – 4000 a.C)": {
        intro: "Curiosidade:As primeiras agulhas de costura foram inventadas há 20 mil anos, feitas de ossos de animais ",
        perguntas: [
            { q: "1.Durante o período Paleolítico, os grupos humanos não possuíam habitação fixa e deslocavam-se constantemente em busca de alimentos. Como é chamado esse modo de vida?", a: ["Urbanismo", "Nomandismo", "Sedentarismo", "Feudalismo"], c: 1, e: "O nomadismo define o estilo de vida de grupos que se mudam com frequência para caçar e coletar recursos naturais. " },
            { q: "2. A 'Revolução Neolítica' foi um marco na história da humanidade. Qual foi a principal transformação ocorrida nesse período?", a: ["Descoberta do Fogo", "O desenvolvimentoda agricultura e domesticação de animais.", "A invenção de Escrita Cuneiforme", "A Criação de Máquinas a vapor"], c: 1, e: "Essas práticas permitiram que o ser humano produzisse o próprio alimento e se fixasse em um lugar" },
            { q: "3. As pinturas feitas em paredes de cavernas são fontes históricas fundamentais para o estudo da Pré-História. Qual o nome dado a esse tipo de registro?", a: ["Arte Pré-Histórica", "Hierogrifos", "Pinturas Ruprestes", "Pinturas de Caverna"], c: 2, e: "As pinturas rupestres são gravuras ou desenhos feitos em rochas por povos pré-histórico" },
            { q: "4. Durante o Paleolítico, os grupos humanos produziam instrumentos essenciais para a caça e a coleta. Quais eram as principais matérias-primas utilizadas na fabricação dessas ferramentas?", a: ["Ferro", "Plástico", "Pedra Lascada", "Aço"], c: 2, e: "Na construção das ferramentas eram se utilizadas lascas de Pedras por isso o periodo ficou conhecido como: Idade da Pedra Lascada." },
            { q: "5. Qual destas atividades permitiu aos seres humanos do Neolítico abandonarem o nomadismo?", a: ["Descoberta do Fogo", "Revolução Agricula", "Zonas de Caça", "Comercio entre Tribos"], c: 1, e: "Com a Agricultura e a Domesticação de animais permitiu fixar moradia." }
        ]
    },
    "Idade Antiga (4000 a.C. — 476 d.C)": {
        intro: "Curiosidade:No Egito Antigo, os gatos eram tão sagrados que matá-los era um crime punível com a morte",
        perguntas: [
            { q: "1.As Pirâmides são de qual povo?", a: ["Chinês", "Egípcio", "Asteca", "Grego"], c: 1, e: "Eram túmulos monumentais para Faraós." },
            { q: "2.Quem criou a escrita cuneiforme?", a: ["Gregos", "Sumérios", "Romanos", "Incas"], c: 1, e: "Sumérios foram pioneiros na escrita." },
            { q: "3.A Democracia nasceu em qual cidade?", a: ["Roma", "Atenas", "Esparta", "Cairo"], c: 1, e: "Atenas foi o berço da participação política." },
            { q: "4.Império que criou estradas na Europa:", a: ["Mongol", "Romano", "Viking", "Persa"], c: 1, e: "Roma conectou o mundo antigo." },
            { q: "5.Civilizações nasceram perto de:", a: ["Desertos", "Rios", "Montanhas", "Gelo"], c: 1, e: "Rios como o Nilo eram vitais." }
        ]
    },
    "Idade Médias: (476 d.C. – 1453 d.C)": {
        intro: "Curiosidade:Foi nesta era que surgiram as primeiras universidades do mundo, como a de Bolonha e a de Paris.",
        perguntas: [
            { q: "1.Qual era o sistema de organização social?", a: ["Capitalismo", "Feudalismo", "Socialismo", "Escambo"], c: 1, e: "O Feudalismo baseava-se na relação entre Senhores e Servos." },
            { q: "2.Expedições militares para retomar Jerusalém:", a: ["Cruzadas", "Navegações", "Guerras", "Feiras"], c: 0, e: "As Cruzadas duraram séculos e mudaram o comércio." },
            { q: "3.Qual doença dizimou 1/3 da Europa no séc. XIV?", a: ["Gripe", "Peste Negra", "Varíola", "Covid"], c: 1, e: "A Peste Negra foi transmitida por pulgas de ratos." },
            { q: "4.Estilo de igrejas com vitrais e altura:", a: ["Românico", "Gótico", "Barroco", "Moderno"], c: 1, e: "O estilo Gótico buscava levar o olhar aos céus." },
            { q: "5.Quem detinha maior poder na Europa Medieval?", a: ["Reis", "Igreja Católica", "Comerciantes", "Vikings"], c: 1, e: "A Igreja influenciava a política e educação." }
        ]
    },
    "Idade Moderna: (1453 d.C. – 1789 d.C)": {
        intro: "Curiosidade:O café chegou à Europa nesta época e era inicialmente chamado de vinho da Arábia",
        perguntas: [
            { q: "1.Invenção que popularizou os livros:", a: ["Internet", "Prensa", "Rádio", "Papel"], c: 1, e: "A prensa permitiu que ideias circulassem rápido." },
            { q: "2.Quem chegou à América em 1492?", a: ["Cabral", "Colombo", "Vasco", "Magalhães"], c: 1, e: "Colombo buscava as Índias, mas chegou ao Caribe." },
            { q: "3.Movimento artístico que valorizava o homem:", a: ["Renascimento", "Realismo", "Barroco", "Gótico"], c: 0, e: "O Renascimento buscou inspiração na Grécia Antiga." },
            { q: "4.Liderou a Reforma Protestante:", a: ["Lutero", "Da Vinci", "Rei Artur", "Papa"], c: 0, e: "Martinho Lutero questionou a Igreja Cristã." },
            { q: "5.O regime de poder total do Rei era o:", a: ["Democracia", "Absolutismo", "República", "Anarquia"], c: 1, e: "O Rei era visto como representante de Deus." }
        ]
    },
    "Idade Contemporânea: (1789 d.C. – Atualidade)": {
        intro: "Curiosidade:O primeiro site da internet foi ao ar em 1991 e ainda pode ser acessado hoje.",
        perguntas: [
            { q: "1.Revolução que deu fim ao Absolutismo na França:", a: ["Inglesa", "Francesa", "Industrial", "Russa"], c: 1, e: "A Revolução Francesa (1789) espalhou ideais de Liberdade." },
            { q: "2.A troca de trabalho manual por máquinas foi a:", a: ["Revolução Digital", "Revolução Industrial", "Agrícola", "Verde"], c: 1, e: "A Revolução Industrial mudou as cidades." },
            { q: "3.Queda de qual muro marcou o fim da Guerra Fria?", a: ["Muro de Berlim", "Muro da China", "Muro das Lamentações", "Muro de Gelo"], c: 0, e: "Simbolizou a unificação alemã." },
            { q: "4.Invenção que revolucionou o fim do séc. XX:", a: ["TV", "Internet", "Telégrafo", "Jornal"], c: 1, e: "A internet conectou o mundo em tempo real." },
            { q: "5.Principal desafio global do século XXI:", a: ["Guerra de Espadas", "Mudanças Climáticas", "Descobrir o Fogo", "Inventar a Roda"], c: 1, e: "O clima é a maior pauta científica atual." }
        ]
    }
};

let eras = Object.keys(gameDatabase);
let eraIdx = 0, questIdx = 0, score = 0, playerName = "";

function startGame() {
    const input = document.getElementById('player-name-input');
    playerName = input.value.trim();
    if (!playerName) return alert("Por favor, digite seu nome!");

    document.getElementById('start-screen').classList.add('hidden');
    document.querySelector('.content-wrapper').classList.remove('hidden');
    document.getElementById('game-ui').classList.remove('hidden');
    document.querySelector('.user-badge').innerText = `Viajante: ${playerName}`;
    render();
}

function render() {
    const nomeEra = eras[eraIdx];
    const eraData = gameDatabase[nomeEra];
    const pAtual = eraData.perguntas[questIdx];
    const guia = document.getElementById('guide-text');
    const sprite = document.getElementById('cronos-sprite');

    sprite.style.filter = "drop-shadow(0 0 20px var(--blue))";

    if (questIdx === 0) {
        guia.innerText = eraData.intro;
    } else {
        guia.innerText = `Vamos lá, ${playerName}! Pergunta ${questIdx + 1} de 5.`;
    }

    document.getElementById('era-label').innerText = `ERA: ${nomeEra}`;
    document.getElementById('era-title').innerText = nomeEra;
    document.getElementById('question-text').innerText = pAtual.q;
    document.getElementById('question-area').classList.remove('hidden');
    document.getElementById('feedback-area').classList.add('hidden');

    const grid = document.getElementById('options-grid');
    grid.innerHTML = "";
    pAtual.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn-game option-btn';
        btn.innerText = opt;
        btn.onclick = () => verify(i);
        grid.appendChild(btn);
    });
}

function verify(choice) {
    const loader = document.getElementById('loader-overlay');
    const guia = document.getElementById('guide-text');
    const sprite = document.getElementById('cronos-sprite');

    loader.classList.remove('hidden');

    setTimeout(() => {
        loader.classList.add('hidden');
        const eraData = gameDatabase[eras[eraIdx]];
        const pAtual = eraData.perguntas[questIdx];
        const correct = choice === pAtual.c;

        document.getElementById('question-area').classList.add('hidden');
        document.getElementById('feedback-area').classList.remove('hidden');
        document.getElementById('feedback-title').innerText = correct ? "✅ EXCELENTE!" : "❌ QUASE...";
        document.getElementById('feedback-explanation').innerText = pAtual.e;

        if (correct) {
            score += 4;
            updateHUD();
            guia.innerText = `Incrível, ${playerName}! Resposta correta!`;
            sprite.style.filter = "drop-shadow(0 0 30px var(--success))";
        } else {
            guia.innerText = `Essa foi difícil, né? Aprender com o erro é parte da história!`;
            sprite.style.filter = "drop-shadow(0 0 30px var(--error))";
        }

        document.getElementById('btn-next-action').innerText = (questIdx === 4) ? "CONCLUIR ERA ➔" : "PRÓXIMA PERGUNTA ➔";
    }, 600);
}

function nextStep() {
    const guia = document.getElementById('guide-text');
    questIdx++;

    if (questIdx < gameDatabase[eras[eraIdx]].perguntas.length) {
        render();
    } else {
        // PARABÉNS AO FINAL DA ERA
        guia.innerText = `PARABÉNS, ${playerName}! Você dominou a ${eras[eraIdx]}!`;

        eraIdx++;
        questIdx = 0;

        if (eraIdx < eras.length) {
            // Pequeno delay para ler o parabéns antes de renderizar a próxima era
            setTimeout(render, 2500);
        } else {
            finish();
        }
    }
}

function updateHUD() {
    document.getElementById('knowledge-percent').innerText = score + "%";
    document.getElementById('xp-bar').style.width = score + "%";
}

function finish() {
    document.getElementById('quiz-card').innerHTML = `
        <h1 style="color:var(--gold)">🏆 MESTRE DO TEMPO!</h1>
        <p style="margin:20px 0;">Jornada finalizada, ${playerName}. Sua sabedoria histórica final é de ${score}%.</p>
        <button onclick="location.reload()" class="btn-game btn-start">REINICIAR EXPERIÊNCIA</button>
    `;
    document.getElementById('guide-text').innerText = `Missão cumprida! Você agora detém o conhecimento das eras.`;
}