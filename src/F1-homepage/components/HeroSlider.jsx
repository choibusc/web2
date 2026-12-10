import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { asset } from "../data/drivers";

const SLIDES = ["hero1.jpg", "hero2.jpg", "hero3.jpg", "hero4.jpg"];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // 4초마다 자동 전환 (마우스를 올리거나 포커스가 있으면 정지, 수동 이동 시 타이머 재시작)
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 4000);
    return () => clearInterval(id);
  }, [paused, current]);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <section
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-slider">
        {SLIDES.map((file, i) => (
          <div
            key={file}
            className={"slide" + (i === current ? " active" : "")}
            style={{ backgroundImage: `url('${asset("images/" + file)}')` }}
          />
        ))}
      </div>

      <button type="button" className="hero-arrow left" onClick={prev} aria-label="이전 사진">‹</button>
      <button type="button" className="hero-arrow right" onClick={next} aria-label="다음 사진">›</button>

      <div className="hero-text">
        <h2>Formula 1</h2>
        <p>F1</p>
        <span>Speed · Technology · Competition</span>
        <div>
          <Link to="/teams" className="hero-btn">드라이버 보러 가기 →</Link>
        </div>
      </div>

      <div className="hero-dots">
        {SLIDES.map((file, i) => (
          <button
            key={file}
            type="button"
            className={"hero-dot" + (i === current ? " active" : "")}
            onClick={() => setCurrent(i)}
            aria-label={`${i + 1}번째 사진`}
          />
        ))}
      </div>
    </section>
  );
}
