import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import HeroSlider from "../components/HeroSlider.jsx";
import { asset } from "../data/drivers";

const INFOS = [
  { title: "경기 방식", text: "여러 나라의 서킷에서 레이스가 열리며, 가장 빠르게 완주한 드라이버가 우승합니다." },
  { title: "그랑프리", text: "각 나라에서 열리는 F1 경기를 그랑프리라고 부릅니다." },
  { title: "포인트 제도", text: "순위에 따라 포인트를 얻고, 시즌 종료 후 가장 높은 점수를 얻은 선수가 챔피언이 됩니다." },
];

const TECHS = [
  { title: "공기역학", text: "차량이 빠르게 달릴 때 안정적으로 코너를 돌 수 있도록 도와줍니다." },
  { title: "하이브리드 파워유닛", text: "엔진과 전기 에너지를 함께 사용하여 높은 성능을 냅니다." },
  { title: "타이어 전략", text: "타이어 종류와 교체 시점은 경기 결과에 큰 영향을 줍니다." },
  { title: "피트스톱", text: "몇 초 안에 타이어를 교체하는 팀워크가 중요한 요소입니다." },
];

// 갤러리 사진은 hero 이미지를 재사용 (파일이 없으면 그라데이션 배경이 보임)
const GALLERY = [
  { label: "Racing Track", file: "hero1.jpg" },
  { label: "F1 Machine", file: "hero2.jpg" },
  { label: "Pit Stop", file: "hero3.jpg" },
  { label: "Grand Prix", file: "hero4.jpg" },
];

export default function Home() {
  const { hash } = useLocation();

  // /#about 같은 해시 링크는 해당 섹션으로 스크롤, 없으면 맨 위로
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <HeroSlider />

      <section id="about" className="section">
        <h2>About F1</h2>
        <p>
          Formula 1은 세계 최고 수준의 자동차 경주 대회입니다.
          각 팀은 최첨단 기술이 적용된 레이싱카를 제작하고,
          드라이버들은 전 세계의 서킷에서 경쟁합니다.
        </p>
        <div className="info-box">
          {INFOS.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="technology" className="section">
        <h2>F1 Technology</h2>
        <div className="tech-container">
          {TECHS.map((t) => (
            <div className="tech-box" key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="section">
        <h2>Gallery</h2>
        <div className="gallery-container">
          {GALLERY.map((g) => (
            <div className="gallery-card" key={g.label}>
              <div
                className="gallery-photo"
                style={{ backgroundImage: `url('${asset("images/" + g.file)}')` }}
              />
              <span className="gallery-label">{g.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
