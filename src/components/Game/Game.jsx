import "./Game.css";

export default function Game() {
  return (
    <section id="game" className="section game">
      <p className="section-label">Game</p>
      <h2>私が作った神ゲーの集まり</h2>

      <div className="game-cards">
        {/* 1個目 */}
        <a
          href="https://manosaba-shogi.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="game-card"
        >
          <img src="/images/game1.jpg" alt="魔法少女ノ魔法将棋" />

          <div className="game-content">
            <h3>魔法少女ノ魔法将棋</h3>
            <p>
              まのさばキャラで戦う将棋よ。各キャラが魔法を使えるから、それを駆使して戦うわ。
            </p>
          </div>
        </a>

        {/* 将棋の隣：まのさばポケモン */}
        <a
          href="https://manosaba-pokemon.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="game-card"
        >
          <div className="game-pokemon-art" role="img" aria-label="まのさばポケモンのナノカ・シェリー・ヒロの立ち絵">
            <span className="game-pokemon-orbit game-pokemon-orbit-left" aria-hidden="true" />
            <span className="game-pokemon-orbit game-pokemon-orbit-right" aria-hidden="true" />
            <img className="game-pokemon-character game-pokemon-character-left" src="https://manosaba-pokemon.vercel.app/characters/sherry.png" alt="" loading="lazy" />
            <img className="game-pokemon-character game-pokemon-character-center" src="https://manosaba-pokemon.vercel.app/characters/nanoka.png" alt="" loading="lazy" />
            <img className="game-pokemon-character game-pokemon-character-right" src="https://manosaba-pokemon.vercel.app/characters/hiro.png" alt="" loading="lazy" />
            <span className="game-pokemon-label" aria-hidden="true">ONLINE BATTLE</span>
          </div>
          <div className="game-content">
            <h3>まのさばポケモン</h3>
            <p>13人の魔法少女でパーティを組んでバトル！ 技や持ち物を工夫して、CPU戦やオンライン対戦を楽しみなさい。</p>
          </div>
        </a>

        {/* 2個目 */}
        <a
          href="https://ema-oshioki.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="game-card"
        >
          <img src="/images/game2.jpg" alt="漢字力でエマちゃんを救おう！" />

          <div className="game-content">
            <h3>漢字力でエマちゃんを救おう！</h3>
            <p>
              徐々に迫ってくるプレス機で桜羽エマが圧殺されないうちに、漢字の読み方を10個答えるゲームよ。
            </p>
          </div>
        </a>

        {/* 3個目 */}
        <a
          href="https://ema-feeding-game.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="game-card"
        >
          <img src="/images/game3.jpg" alt="まのさば船渡りパズル" />

          <div className="game-content">
            <h3>桜羽エマに手料理を作ろう！</h3>
            <p>
              食いしん坊な小娘に手料理を振る舞うわ。美味しく食べてくれるけど、4つ目のボタンを押したら…？
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}