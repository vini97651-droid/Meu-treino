# ApexFit • Treino & TAF Brasil

Aplicativo web (PWA) de treino e preparação para TAF de concursos, publicado no GitHub Pages:
**https://vini97651-droid.github.io/Meu-treino/**

## O que o app faz

- Treinos por objetivo: **TAF**, **Emagrecer**, **Fortificar** e **Trincar**, com telas próprias para cada modo.
- Exercícios com imagem anatômica (músculo-alvo em vermelho), animação início/fim e vídeos realistas por padrão de movimento (carregados sob demanda).
- Timers de descanso, tiros, simulado TAF, atividades do TAF (corrida, natação, barra, abdominal, flexão, salto, shuttle, tiro 50m) e esteira Bluetooth.
- Evolução: histórico de treinos, corrida, peso, gráficos do TAF e status APTO por edital.
- Conta com login (e-mail/senha, Google, telefone e link de e-mail) via Firebase, sincronização na nuvem e ranking de corrida com consentimento.
- **Modo ADM**: ao entrar com a conta do administrador, a tela Conta mostra o botão **Cliente / Administração**; no modo Administração as abas mudam para Painel, Clientes, Ranking e Saúde.

## Estrutura do repositório

| Arquivo | Descrição |
| --- | --- |
| `index.html` | O app inteiro (HTML, CSS e JS em um arquivo só). |
| `exercicios-imagens.js` | Imagens anatômicas dos 40 padrões de exercício (WebP em base64, carregamento preguiçoso). |
| `exercicios-videos/` | Vídeos realistas por padrão (`<padrao>.js`, MP4 em base64 sob demanda); padrões sem vídeo usam a animação início/fim. |
| `sw.js` | Service worker do PWA (offline e cache). Suba a versão do `CACHE_NAME` a cada publicação. |
| `manifest.json` + `icons/` | Manifesto e ícones do PWA (instalação na tela inicial). |
| `firestore.rules` | Regras de segurança do Firestore (referência; a publicação é feita no console do Firebase). |
| `.nojekyll` | Evita o processamento Jekyll do GitHub Pages (deploy mais rápido e previsível). |

## Como publicar uma nova versão

1. Crie uma branch a partir da `main`, faça as alterações e suba a versão (título, rodapé do app e `CACHE_NAME` no `sw.js`).
2. Abra um Pull Request descrevendo a mudança em português e faça o merge na `main`.
3. O GitHub Pages publica automaticamente a partir da `main` — pode levar alguns minutos para o site virar. No celular, fechar e reabrir o app força a atualização.

## Backend

Firebase (projeto `apexfit-taf`, plano Spark): Authentication e Firestore (coleções `users` e `ranking`).
As regras garantem que cada usuário só acessa os próprios dados, que o ranking só é lido com consentimento ativo e que a leitura administrativa exige a conta do ADM com e-mail verificado.
