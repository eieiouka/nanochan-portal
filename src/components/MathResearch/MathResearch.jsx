import "./MathResearch.css";

export default function MathResearch() {
  return (
    <section id="math" className="section math-research" aria-labelledby="math-title">
      <div className="math-research-inner">
        <p className="math-research-label">Math</p>
        <h2 id="math-title">数学・研究</h2>

        <a
          href="https://nanoka-triangle-square.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="math-research-card"
          aria-labelledby="math-research-card-title"
        >
          <img
            src="/images/math-research.png"
            alt="正三角形と正方形を描いた数学研究サイトの紹介画像"
            width="1200"
            height="630"
            loading="lazy"
            decoding="async"
          />
          <div className="math-research-content">
            <p className="math-research-kicker">計画性のないナノカちゃんの研究公開</p>
            <h3 id="math-research-card-title">124年来の未解決問題の証明</h3>
            <p className="math-research-subtitle">正三角形と正方形の3分割不可能性〈鏡映あり〉</p>
            <p className="math-research-description">
              論文・解説・資料をまとめた研究サイトです。
              証明の概要と原論文を読めます。
            </p>
            <span className="math-research-link">研究サイトを見る <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </div>
    </section>
  );
}
