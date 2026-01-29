const game = {
    score: 0,
    autosnow: 0,
    multiplayer: 1,

    autoSnowCost: 10,
    multiplayerCost: 50,

    load: function() {
        const saved = localStorage.getItem('snow_clicker');
        if (saved) {
            const data = JSON.parse(saved);

            this.score = data.score || 0;
            this.autoSnow = data.autoSnow || 0;
            this.multiplayer = data.multiplayer || 1;
            this.autoSnowCost = data.autoSnowCost || 10;
            this.multiplayerCost = data.multiplayerCost || 50;
        }
        this.updateButtons();
    },
    save: function() {
        localStorage.setItem('snow clicker', JSON.stringify({
            score: this.score,
            autoSnow: this.autoSnow,
            multiplayer: this.multiplayer,
            autoSnowCost: this.autoSnowCost,
            multiplayerCost: this.multiplayerCost
        }));
    },
    createSnowflake: function() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + 'vw';

        snowflake.style.fontsize = (15 + Math.random() * 20) + 'px';

        snwoflake.style.opacity = 0.7 + Math.random() * 0.3;
        const duration = 3 + Math.random() * 4;
        snowflake.style.animationDuration = duration + 's';

        document.getElementById('snow-container').appendChild(snowflake);
        
        setTimeout(() => {
            snowflake.remove();
        }, duration * 1000);
    },
updateUI: function() {
    document.getElementById('score').textContent = this.score;
  },
updateButtons: function() {
    document.getElementById('auto-snow').textContent = 
      `Авто-снег (${this.autoSnow}) - ${this.autoSnowCost}❄️`;
    document.getElementById('multiplier').textContent = 
      `×${this.multiplier} очки - ${this.multiplierCost}❄️`;
  }
};
game.load();
game.updateUI();

document.getElementById('click-area').addEventListener('click', () => {
    game.score += 1 * game.multiplayer;
    game.updateUI();
    game.createSnowflake();
    game.save();
});

setInterval(() => {
    if (game.autoSnow > 0) {
        game.score += game.autoSnow * game.multiplayer;
        game.updateUI();
        game.save();

        const count = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < count; i++) {
            setTimeout(() => game.createSnowflake(), i * 100);
        }
    }
}, 1000);

document.getElementsById('auto-snow').addEventListener('click', () => {
    if (game.score >= game.autoSnowCost) {
        game.score -= game.autoSnowCost;
        game.autoSnow++;
        game.autoSnowCost = Math.round(game.autoSnowCost * 1.5);

        game.updateUI();
        game.updateButtons();
        game.save();
    }
});

document.getElementById('multiplayer').addEventListener('click', () => {
    if (game.score >= game.multiplayerCost) {
        game.score -= game.multiplayerCost;
        game.multiplayer *= 2;
        game.multiplayerCost = Math.round(game.multiplayerCost * 2,5);

        game.updateUI();
        game.updateButtons();
        game.save();
    }
});

document.getElementById('save-btn').addEventListener('click', () => {
    if (Telegram.WebApp) {
        const data = JSON.stringify({
            score: game.score,
            autoSnow: game.autoSnow,
            multiplayer: game.multiplayer,
            autoSnowCost: game.autoSnowCost,
        });
        Telegram.WebApp.sendData(data);
        alert('💾 Прогресс сохранен и отправлен в Telegram!')
    } else {
        alert([' Эта функция работает только внутри Telegram Mini App'])
    }
});