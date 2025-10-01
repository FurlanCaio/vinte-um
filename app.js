const Dice = {
    data() {
        return {
            imagens: ["./d1.png","./d2.png","./d3.png","./d4.png","./d5.png","./d6.png"],
            imagemSorteada: "",
            score_po: 0,
            score_pt: 0,
            player_atual: 1,
            parado_po: false,
            parado_pt: false,
            mensagem: "",
            nextPlayerVisivel: true,
            showDicePlayer1: false,
            showDicePlayer2: false,
            showRollDice: true,
            showStop: false
        }
    },
    methods: {
        submitClick() {
            const indiceAleatorio = Math.floor(Math.random() * this.imagens.length);
            this.imagemSorteada = this.imagens[indiceAleatorio];

            if (this.player_atual === 1) {
                this.score_po += indiceAleatorio + 1;
                this.showDicePlayer1 = true;
                this.showDicePlayer2 = false;
            } else {
                this.score_pt += indiceAleatorio + 1;
                this.showDicePlayer1 = false;
                this.showDicePlayer2 = true;
            }

            this.checarGanhador();
        },

        nextPlayer() {
            if (this.player_atual === 1) {
                this.player_atual = 2;
                this.parado_po = true;
                this.nextPlayerVisivel = false;
                this.showStop = true;
            }
        },

        parar() {
            if (this.player_atual === 1) {
                this.parado_po = true;
                this.player_atual = 2;
                this.nextPlayerVisivel = false;
                this.showStop = true;
            } else {
                this.parado_pt = true;
                this.showStop = false;
                this.showRollDice = false;
            }
            this.checarGanhador();
        },

        reset() {
            this.score_po = 0;
            this.score_pt = 0;
            this.imagemSorteada = "";
            this.player_atual = 1;
            this.parado_po = false;
            this.parado_pt = false;
            this.mensagem = "";
            this.nextPlayerVisivel = true;
            this.showDicePlayer1 = false;
            this.showDicePlayer2 = false;
            this.showRollDice = true;
            this.showStop = false;
        },

        checarGanhador() {
            if (this.score_po === 21 || this.score_pt > 21) {
                this.mensagem = "Jogador 1 venceu";
                this.showRollDice = false;
                this.showStop = false;
                this.nextPlayerVisivel = false;
            } 
            else if (this.score_pt === 21 || this.score_po > 21 || (this.parado_po && this.score_pt > this.score_po)) {
                this.mensagem = "Jogador 2 venceu";
                this.showRollDice = false;
                this.showStop = false;
                this.nextPlayerVisivel = false;
            } 
            else if (this.parado_po && this.parado_pt) {
                if (this.score_po > this.score_pt) {
                    this.mensagem = "Jogador 1 venceu";
                } else if (this.score_pt > this.score_po) {
                    this.mensagem = "Jogador 2 venceu";
                } else {
                    this.mensagem = "Empate";
                }
                this.showRollDice = false;
                this.showStop = false;
                this.nextPlayerVisivel = false;
            }
        }
    }
}

Vue.createApp(Dice).mount("#app");
