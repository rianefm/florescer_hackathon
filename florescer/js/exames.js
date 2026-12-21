// Regras de rastreamento no SUS (Ministério da Saúde e INCA). 
const EXAMES = [
  { id: "colo", de: 25, ate: 64, nome: "Exame do colo do útero (teste DNA-HPV ou Papanicolau)",
    quando: "Com resultado negativo no teste DNA-HPV, repetir em 5 anos.",
    dica: "O SUS está trocando o Papanicolau pelo teste DNA-HPV aos poucos, e a oferta varia por município. Onde o teste novo ainda não chegou, o Papanicolau continua. Pergunte na sua UBS qual está disponível." },
  { id: "mam40", de: 40, ate: 49, nome: "Mamografia (40 a 49 anos)",
    quando: "Sob demanda.",
    dica: "Nessa faixa, a decisão é sua em conjunto com um profissional de saúde. Converse na UBS." },
  { id: "mam50", de: 50, ate: 74, nome: "Mamografia (50 a 74 anos)",
    quando: "A cada 2 anos, mesmo sem sintomas.",
    dica: "É a faixa em que o rastreamento regular mais ajuda a encontrar o câncer de mama cedo." }
];

const caule = document.getElementById("caule");
const resumo = document.getElementById("resumo");
const erro = document.getElementById("erro");
const selEx = document.getElementById("lembrete-exame");

function desenhar(idade) {
  caule.replaceChildren();
  EXAMES.forEach(e => {
    const vale = idade !== null && idade >= e.de && idade <= e.ate;
    caule.append(el("li", vale ? { class: "agora" } : {},
      vale ? el("span", { class: "etiqueta" }, "Vale para você agora") : "",
      el("h3", {}, e.nome),
      el("p", {}, el("strong", {}, "Quando: "), e.quando),
      el("p", {}, e.dica)));
  });
}

function opcoesLembrete(idade) {
  selEx.replaceChildren();
  const lista = idade === null ? EXAMES : EXAMES.filter(e => idade >= e.de && idade <= e.ate);
  (lista.length ? lista : EXAMES).forEach(e => selEx.append(el("option", { value: e.nome }, e.nome)));
}

document.getElementById("ver").addEventListener("click", () => {
  const idade = parseInt(document.getElementById("idade").value, 10);
  erro.hidden = true;
  if (!(idade >= 10 && idade <= 100)) {
    erro.hidden = false;
    erro.textContent = "Digite uma idade entre 10 e 100 anos.";
    return;
  }
  desenhar(idade);
  opcoesLembrete(idade);
  const vale = EXAMES.filter(e => idade >= e.de && idade <= e.ate);
  resumo.hidden = false;
  resumo.textContent = vale.length
    ? "Para quem tem " + idade + " anos, estes exames se aplicam: " + vale.map(e => e.nome).join("; ") + "."
    : idade > 74
      ? "Acima de 74 anos, a mamografia é decidida em conjunto com um profissional de saúde, considerando a saúde geral e a expectativa de vida. Converse na UBS."
      : "Para " + idade + " anos, as regras abaixo não preveem exame de rotina. Converse com a UBS sobre o que é melhor para você.";
});

// Lembrete em arquivo .ics gerado no próprio navegador (nada vai para servidor).
document.getElementById("baixar").addEventListener("click", () => {
  const data = document.getElementById("lembrete-data").value;
  const msg = document.getElementById("lembrete-msg");
  msg.hidden = false;
  if (!data) { msg.textContent = "Escolha uma data para o lembrete."; return; }
  const ini = data.replaceAll("-", "");
  const fimD = new Date(data + "T12:00:00"); fimD.setDate(fimD.getDate() + 1);
  const fim = fimD.toISOString().slice(0, 10).replaceAll("-", "");
  const carimbo = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const nome = selEx.value;
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Florescer//PT-BR", "BEGIN:VEVENT",
    "UID:" + Date.now() + "@florescer", "DTSTAMP:" + carimbo,
    "DTSTART;VALUE=DATE:" + ini, "DTEND;VALUE=DATE:" + fim,
    "SUMMARY:Lembrete: " + nome,
    "DESCRIPTION:Marque ou confirme este exame na sua UBS. Informação geral que não substitui profissional de saúde.",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a", { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: "lembrete-florescer.ics" });
  a.click();
  msg.textContent = "Lembrete baixado. Abra o arquivo para adicionar à sua agenda.";
});

const hoje = new Date();
document.getElementById("lembrete-data").min =
  new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
desenhar(null);
opcoesLembrete(null);
