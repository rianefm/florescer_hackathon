const PERGUNTAS = [
  { t: "se sentiu triste ou sem ânimo?" },
  { t: "dormiu mal ou teve o sono bagunçado?" },
  { t: "se sentiu ansiosa, tensa ou muito sobrecarregada?" },
  { t: "se sentiu sem energia para as tarefas do dia?" },
  { t: "teve com quem conversar quando precisou?", inv: true }
];
const OPCOES = ["Quase nunca", "Às vezes", "Com frequência"];
const area = document.getElementById("perguntas");

PERGUNTAS.forEach((p, i) => {
  area.append(el("fieldset", { class: "pergunta" },
    el("legend", {}, "Nas últimas duas semanas, com que frequência você " + p.t),
    OPCOES.map((o, v) => el("label", {}, el("input", { type: "radio", name: "p" + i, value: p.inv ? 2 - v : v }), o))));
});

const NIVEIS = [
  "Parece um período mais tranquilo. Continue cuidando de si: sono, pausas e conversas ajudam a manter o equilíbrio.",
  "Vale cuidar de si com atenção e conversar com alguém de confiança. Se esse cansaço continuar, a UBS pode orientar você.",
  "O que você descreveu merece apoio. Procure a UBS ou um CAPS para conversar com um profissional. Você não precisa resolver isso sozinha. Se estiver muito difícil agora, ligue para o CVV: 188."
];

document.getElementById("checkin").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("erro").hidden = true;
  const f = e.target;
  let soma = 0;
  for (let i = 0; i < PERGUNTAS.length; i++) {
    const marcada = f.querySelector("input[name=p" + i + "]:checked");
    if (!marcada) { alert_("Responda todas as perguntas para ver o resultado."); return; }
    soma += +marcada.value;
  }
  const nivel = soma <= 3 ? 0 : soma <= 6 ? 1 : 2;
  const r = document.getElementById("resultado");
  r.hidden = false;
  r.querySelector("p").textContent = NIVEIS[nivel];
  const sim = (f.querySelector("input[name=risco]:checked") || {}).value === "sim";
  document.getElementById("ajuda-urgente").hidden = !sim;
  (sim ? document.getElementById("ajuda-urgente") : r).focus();
});

function alert_(t) {
  const m = document.getElementById("erro");
  m.hidden = false;
  m.textContent = t;
}

// Respiração guiada (4s inspira, 4s segura, 6s solta)
const circ = document.getElementById("circulo");
const txt = document.getElementById("resp-texto");
const btn = document.getElementById("resp-btn");
const FASES = [{ n: "Inspire", s: 4, e: 1.5 }, { n: "Segure", s: 4, e: 1.5 }, { n: "Solte", s: 6, e: 1 }];
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = null, fase = 0;

function passo() {
  const f = FASES[fase % FASES.length];
  txt.textContent = f.n + " (" + f.s + " segundos)";
  if (!reduz) { circ.style.transitionDuration = f.s + "s"; circ.style.transform = "scale(" + f.e + ")"; }
  fase++;
  timer = setTimeout(passo, f.s * 1000);
}
btn.addEventListener("click", () => {
  if (timer) {
    clearTimeout(timer); timer = null; fase = 0;
    circ.style.transform = "scale(1)";
    txt.textContent = "Exercício parado.";
    btn.textContent = "Começar";
  } else {
    btn.textContent = "Parar";
    passo();
  }
});
