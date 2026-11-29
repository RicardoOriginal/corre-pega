# Corre & Pega! 🏃‍♂️🪙

Um jogo simples de correr, pular e pegar moedinhas, feito para crianças aprenderem programação com ajuda de IA.

Ele roda no **navegador**, no **Android** e no **iPhone** com o mesmo código (JavaScript).

- Motor do jogo: [Phaser 4](https://phaser.io)
- Ferramenta de desenvolvimento: [Vite](https://vite.dev)
- Gerar app Android/iOS: [Capacitor](https://capacitorjs.com)

---

## 1. Rodar no computador

Precisa do [Node.js](https://nodejs.org) instalado (versão 20 ou mais nova).

```bash
npm install     # só na primeira vez
npm run dev     # abre o jogo em http://localhost:5173
```

O endereço "Network" que aparece no terminal abre o jogo no **celular**, se ele estiver no mesmo Wi-Fi.
Salve qualquer arquivo e o jogo atualiza sozinho.

## 2. Onde mexer (para a criança)

| Arquivo | O que tem lá |
|---|---|
| `src/config.js` | **Comece por aqui!** Velocidade, altura do pulo, pulo duplo, cores, título |
| `src/texturas.js` | Desenhos do personagem, moeda, cacto, pedra, chão e nuvem |
| `src/som.js` | Sons de pulo, moeda e batida |
| `src/cenas/Inicio.js` | Tela inicial |
| `src/cenas/Jogo.js` | Regras do jogo: pular, criar moedas e obstáculos, bater |
| `src/cenas/FimDeJogo.js` | Tela de fim de jogo e recorde |

### Ideias de desafios para pedir à IA

1. "Deixe o personagem azul e o pulo mais alto."
2. "Coloque pulo triplo."
3. "Crie uma moeda especial roxa que vale 5 pontos."
4. "Faça o céu escurecer quando eu passar de 20 moedas."
5. "Adicione um passarinho voando como novo obstáculo."
6. "Dê 3 vidas ao jogador em vez de perder na primeira batida."
7. "Mostre a distância percorrida em metros."
8. "Invente novas frases para o policial." (dica: estão em `src/config.js`)
9. "A cada batida, o policial chega mais perto. Na terceira, ele pega o jogador."

Dica: peça para a IA **explicar** o que mudou antes de aceitar. Assim se aprende de verdade.

## 3. Publicar na internet (grátis) para mostrar aos amigos

Este é o jeito mais fácil de compartilhar: vira um link que abre em qualquer celular.

1. Crie uma conta no [GitHub](https://github.com) (um adulto responsável deve criar ou acompanhar a conta).
2. Crie um repositório novo (ex.: `corre-pega`) e envie este projeto:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do jogo"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/corre-pega.git
   git push -u origin main
   ```
3. No GitHub, abra **Settings → Pages** e em **Source** escolha **GitHub Actions**.
4. Pronto! A cada `git push` o jogo é publicado de novo em
   `https://SEU-USUARIO.github.io/corre-pega/`

No celular, abra o link e use **"Adicionar à tela inicial"** para ele ficar com ícone, parecido com um app.

## 4. Gerar o app Android e iOS

```bash
npm run android   # gera o jogo e abre no Android Studio
npm run ios       # gera o jogo e abre no Xcode (só funciona em Mac)
```

- **Android**: precisa do [Android Studio](https://developer.android.com/studio). Dá para instalar o app direto em um celular por cabo USB, sem pagar nada.
- **iOS**: precisa de um Mac com Xcode. Dá para instalar no próprio iPhone com uma conta Apple gratuita (o app vale por 7 dias).
- **Lojas**: publicar na Google Play custa US$ 25 (uma vez só). Na App Store custa US$ 99 por ano. A conta de publicação precisa ser de um adulto.

Sempre que mudar o código, rode o comando de novo para atualizar o app.

## 5. Usar imagens próprias

Hoje os desenhos são feitos por código em `src/texturas.js`. Para usar uma imagem desenhada pela criança:

1. Coloque o arquivo em `public/imagens/` (ex.: `public/imagens/heroi.png`).
2. Em `src/cenas/Preparar.js`, adicione um `preload()`:
   ```js
   preload() {
     this.load.image('jogador-correndo-1', 'imagens/heroi.png');
   }
   ```
3. Apague o desenho com o mesmo nome em `texturas.js`.
# corre-pega
