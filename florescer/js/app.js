// Saída rápida: troca a tela e impede voltar com o botão "Voltar".
// Atenção: não apaga todo o histórico do navegador.
function saidaRapida() { window.location.replace("https://www.google.com/search?q=previsao+do+tempo"); }
document.getElementById("saida").addEventListener("click", saidaRapida);
let escCont = 0, escTempo;
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  escCont++;
  clearTimeout(escTempo);
  escTempo = setTimeout(() => { escCont = 0; }, 1500);
  if (escCont >= 3) saidaRapida();
});

// Cria elementos sem innerHTML.
function el(tag, props = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) n.setAttribute(k, v);
  filhos.flat().forEach(f => n.append(f));
  return n;
}
