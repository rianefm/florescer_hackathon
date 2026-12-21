# 🌸 Florescer

Guia web de saúde integral da mulher, em linguagem simples e sem cadastro: exames preventivos do SUS por idade, cuidado com a mente e proteção contra a violência.

**🔗 Site no ar:** https://rianeferreiramenezes1797427140263.1510110.meusitehostgator.com.br/index.html

> Projeto de demonstração criado para o **Hackathon Tech Girls** (tema: Saúde Pública). Conteúdo educativo geral, que não substitui profissionais de saúde.

## O problema

O câncer do colo do útero é o terceiro mais incidente entre as mulheres brasileiras, e a prevenção depende de exames feitos no tempo certo. As regras também mudaram: em 2025, o SUS passou a substituir gradualmente o Papanicolau pelo teste DNA-HPV, repetido a cada cinco anos quando o resultado é negativo, e o Ministério da Saúde atualizou as faixas etárias da mamografia. Informações sobre exames, saúde mental e proteção contra a violência costumam estar espalhadas e em linguagem técnica. O Florescer reúne tudo isso em um só lugar.

## A solução

O site tem três frentes de cuidado e uma página institucional:

| Página | O que faz |
|---|---|
| **Exames** | A pessoa informa a idade e vê quais exames preventivos o SUS oferece (mamografia e exame do colo do útero). Explica o teste DNA-HPV, traz perguntas frequentes e gera um lembrete para a agenda. |
| **Mente** | Check-in rápido de bem-estar, respiração guiada e indicação de onde buscar apoio. |
| **Proteção** | Como reconhecer a violência, direitos e a quem recorrer. |
| **Sobre** | Apresenta o problema, a solução, as fontes, as tecnologias, a privacidade e as limitações do projeto. |

## Decisões de projeto

- **Sem cadastro e sem back-end:** o site não pede dados pessoais e não envia o que a pessoa digita a nenhum servidor. O lembrete de exame é gerado no próprio aparelho.
- **Saída rápida:** botão (ou a tecla Esc pressionada 3 vezes) que leva a outra página, pensado para quem precisa de discrição. Não apaga o histórico, e o botão Voltar ainda pode mostrar páginas do site visitadas antes. Isso está dito no próprio site.
- **Telefones sempre visíveis:** 180 (violência contra a mulher), 190 (polícia), 192 (SAMU) e 188 (CVV), no rodapé de todas as páginas.
- **Acessibilidade:** link "Ir para o conteúdo", fonte de alta legibilidade (Atkinson Hyperlegible), linguagem simples e layout responsivo para celular.

## Fontes

- Ministério da Saúde e INCA: diretrizes de rastreamento do câncer do colo do útero (Portaria Conjunta SAES/SECTICS nº 13/2025) e nota técnica sobre mamografia (setembro de 2025).
- Lei Maria da Penha (11.340/2006) e Lei do Feminicídio (13.104/2015).

## Tecnologias

HTML, CSS e JavaScript puros, sem back-end e sem banco de dados. Fontes Atkinson Hyperlegible e Fraunces, carregadas do Google Fonts, que pode registrar o acesso à página. Hospedagem estática na HostGator.

## Como rodar localmente

1. Clone o repositório: `git clone https://github.com/rianefm/florescer_hackathon.git`
2. Abra a pasta `florescer` no VS Code.
3. Inicie com a extensão **Live Server** (ou abra `index.html` no navegador).

## Limitações e próximos passos

- Projeto de demonstração: não substitui consulta com profissional de saúde, e o check-in de bem-estar não é diagnóstico.
- As regras de exames podem mudar. O teste DNA-HPV está sendo implantado aos poucos, e a oferta varia por município. Confirme sempre na UBS da sua cidade.
- Próximos passos: mapa de serviços de saúde por cidade (Leaflet), mais conteúdos e revisão por profissionais de saúde.

## Autora

Riane Ferreira Menezes: [LinkedIn](https://linkedin.com/in/rianeferreira)

## Licença

MIT
