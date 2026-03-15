/* ── screen router ── */
function go(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.scrollTop = 0;
  });
  const el = document.getElementById(id);
  el.classList.add('active');
  el.scrollTop = 0;
}

/* ── quiz data ── */
const QS = [
  {
    text: "Seja honesto(a): quantas vezes você abre o TikTok por dia apenas para rolar vídeos?",
    opts: ["Muitas vezes ao dia","Algumas vezes","Raramente","Quase nunca"],
    emoji:"📱", ctx:"Seu hábito atual",
    hint:"Seja honesto — essa resposta define tudo.",
    nudge:{i:"📊", t:"<strong>Dado real:</strong> Usuários médios abrem o TikTok 8x por dia. Cada abertura é uma oportunidade de criar — ou desperdiçar."}
  },
  {
    text: "Você já pensou que enquanto assiste vídeos… existem pessoas ganhando dinheiro com TikTok?",
    opts: ["Sim, e isso me incomoda","Já pensei algumas vezes","Nunca pensei muito nisso","Não acredito que seja possível"],
    emoji:"💭", ctx:"Consciência",
    hint:"Não há resposta certa — apenas honesta.",
    nudge:{i:"🔥", t:"<strong>Acontece agora:</strong> Criadores moçambicanos faturam com vídeos simples feitos no celular, todos os dias."}
  },
  {
    text: "Você já tentou postar um vídeo no TikTok e recebeu quase nenhuma visualização?",
    opts: ["Sim, e foi frustrante","Sim, tive poucas views","Já tentei algumas vezes","Nunca postei"],
    emoji:"😶", ctx:"Experiência anterior",
    hint:"Sem views não é fracasso — é falta de método.",
    nudge:{i:"🎯", t:"<strong>A causa real:</strong> 91% dos criadores que fracassam postaram sem entender o algoritmo. Com o método certo, muda em semanas."}
  },
  {
    text: "Se continuar usando TikTok apenas para assistir pelos próximos 12 meses… o que vai acontecer?",
    opts: ["Nada vai mudar na minha vida","Vou continuar só consumindo","Talvez eu tente postar algo","Não sei"],
    emoji:"⏳", ctx:"O seu futuro",
    hint:"Pense daqui a um ano. Onde você vai estar?",
    nudge:{i:"⚠️", t:"<strong>Custo invisível:</strong> 4h/dia × 365 dias = <strong>1.460 horas</strong> consumindo, sem nada a mostrar. Esse tempo não volta."}
  },
  {
    text: "Você sabia que pessoas comuns monetizam TikTok com apenas um celular?",
    opts: ["Sim, e quero aprender isso","Já ouvi falar","Não sabia","Parece difícil"],
    emoji:"💰", ctx:"A oportunidade",
    hint:"Não é sorte. É método replicável.",
    nudge:{i:"✅", t:"<strong>É real:</strong> Contas com 5 mil seguidores já geram renda em Moçambique. O tamanho não importa — a estratégia sim."}
  },
  {
    text: "Se existisse um método para crescer no TikTok do zero… você gostaria de aprender?",
    opts: ["Sim, imediatamente","Sim, parece interessante","Talvez","Não tenho certeza"],
    emoji:"🚀", ctx:"A sua decisão",
    hint:"Responda com o estômago, não com o medo.",
    nudge:{i:"🧠", t:"<strong>Fato:</strong> A diferença entre quem cresce e quem não cresce não é talento — é ter ou não ter um sistema."}
  },
  {
    text: "O que mais te impediria de começar a crescer no TikTok hoje?",
    opts: ["Não entender o algoritmo","Não saber que vídeo postar","Medo de não funcionar","Falta de estratégia"],
    emoji:"🔍", ctx:"Sua barreira real",
    hint:"Última pergunta. Seja específico(a).",
    nudge:{i:"💡", t:"<strong>Boa notícia:</strong> Todas essas barreiras têm solução direta. O seu resultado vai revelar seu ponto de partida."}
  }
];

const LETTERS = ['A','B','C','D'];
const SCORES  = [4,3,2,1];
let curQ = 0, total = 0;

/* ── build step dots ── */
function buildDots() {
  const c = document.getElementById('step-dots');
  c.innerHTML = '';
  QS.forEach((_,i) => {
    const d = document.createElement('div');
    d.className = 'dot';
    d.id = 'dot-'+i;
    d.innerHTML = '<div class="dot-fill"></div>';
    c.appendChild(d);
  });
}

function updateDots(cur) {
  QS.forEach((_,i) => {
    const d = document.getElementById('dot-'+i);
    d.className = 'dot' + (i < cur ? ' done' : i === cur ? ' active' : '');
    if (i === cur) d.innerHTML = '<div class="dot-fill"></div>';
    else d.innerHTML = '';
  });
  const labels = [
    "Pergunta 1 de 7 — Começo",
    "Pergunta 2 de 7 — Continue…",
    "Pergunta 3 de 7 — Quase na metade",
    "Pergunta 4 de 7 — Metade! 🔥",
    "Pergunta 5 de 7 — Quase lá",
    "Pergunta 6 de 7 — Falta pouco!",
    "Pergunta 7 de 7 — Última!"
  ];
  document.getElementById('step-hint').textContent = labels[cur] || '';
}

/* ── render question ── */
function renderQ() {
  const q = QS[curQ];

  document.getElementById('q-count').textContent =
    String(curQ+1).padStart(2,'0') + ' / ' + String(QS.length).padStart(2,'0');
  updateDots(curQ);

  document.getElementById('q-emoji').textContent  = q.emoji;
  document.getElementById('q-ctx').textContent    = q.ctx;
  document.getElementById('q-hint-txt').textContent = q.hint;
  document.getElementById('n-icon').textContent   = q.nudge.i;
  document.getElementById('n-txt').innerHTML      = q.nudge.t;

  // reset nudge animation
  const nudgeEl = document.getElementById('nudge');
  nudgeEl.style.animation = 'none';
  nudgeEl.style.opacity   = '0';
  requestAnimationFrame(() => {
    nudgeEl.style.animation = 'fadeIn .5s ease .85s forwards';
  });

  // animate question in
  const qEl = document.getElementById('q-text');
  qEl.style.cssText = 'opacity:0;transform:translateY(14px)';
  qEl.textContent   = q.text;

  // build answers
  const list = document.getElementById('answers');
  list.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'ans';
    b.style.cssText = 'opacity:0;transform:translateY(16px)';
    b.innerHTML =
      `<span class="ans-letter">${LETTERS[i]}</span>` +
      `<span class="ans-text">${opt}</span>`;
    b.addEventListener('click', () => pick(i, b));
    list.appendChild(b);
  });

  requestAnimationFrame(() => {
    qEl.style.cssText = 'transition:all .38s cubic-bezier(.22,1,.36,1);opacity:1;transform:translateY(0)';
    list.querySelectorAll('.ans').forEach((b,i) => {
      setTimeout(() => {
        b.style.cssText = 'transition:opacity .3s ease,transform .34s cubic-bezier(.22,1,.36,1),border-color .18s,background .18s,box-shadow .15s;opacity:1;transform:translateY(0)';
      }, 70 + i*60);
    });
  });
}

function pick(idx, btn) {
  list_lock();
  btn.classList.add('sel');
  total += SCORES[idx];
  setTimeout(() => {
    curQ++;
    if (curQ < QS.length) renderQ();
    else showLoad();
  }, 460);
}

function list_lock() {
  document.querySelectorAll('.ans').forEach(b => {
    b.classList.remove('sel');
    b.style.pointerEvents = 'none';
  });
}

/* ── start quiz ── */
function startQuiz() {
  curQ  = 0;
  total = 0;
  buildDots();
  renderQ();
}

/* ── loading ── */
const LOAD_MSGS = ["Analisando seu perfil","Comparando criadores","Calculando potencial","Preparando resultado"];

function showLoad() {
  go('s-load');
  const bar = document.getElementById('load-bar');
  const msg = document.getElementById('load-msg');
  setTimeout(() => { bar.style.width = '100%'; }, 60);
  let idx = 0;
  const t = setInterval(() => {
    msg.style.cssText = 'opacity:0;transform:translateY(8px);transition:all .28s ease';
    setTimeout(() => {
      msg.textContent  = LOAD_MSGS[++idx % LOAD_MSGS.length];
      msg.style.cssText = 'opacity:1;transform:translateY(0);transition:all .28s ease';
    }, 280);
  }, 900);
  setTimeout(() => { clearInterval(t); showResult(); }, 3400);
}

/* ── result ── */
function showResult() {
  const pct = Math.round(total / (QS.length * 4) * 100);
  go('s-result');
  setTimeout(() => {
    document.getElementById('res-bar').style.width = pct + '%';
    countUp(document.getElementById('res-pct'), pct, 1600);
  }, 350);
  countdown(15 * 60);
}

function countUp(el, target, dur) {
  let s = null;
  const f = ts => {
    if (!s) s = ts;
    const p = Math.min((ts-s)/dur,1);
    const e = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(target*e) + '%';
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

function countdown(secs) {
  const el = document.getElementById('cd-time');
  const t = () => {
    const m = Math.floor(secs/60), s = secs%60;
    el.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    if (secs-- > 0) setTimeout(t, 1000);
  };
  t();
}