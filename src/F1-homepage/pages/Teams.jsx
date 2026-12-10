import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar.jsx";
import TeamFilter from "../components/TeamFilter.jsx";
import TeamCard from "../components/TeamCard.jsx";
import DriverModal from "../components/DriverModal.jsx";
import { teams } from "../data/drivers";

const FAV_KEY = "f1-favorites";

export default function Teams() {
  const [keyword, setKeyword] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [favOnly, setFavOnly] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch { /* 저장 불가 시 무시 */ }
  }, [favorites]);

  // ---- 상태로부터 화면에 보일 목록 계산 (파생 데이터)
  const kw = keyword.trim().toLowerCase();
  const isFiltering = kw !== "" || favOnly || selectedTeam !== "all";

  const filteredTeams = teams
    .filter((t) => selectedTeam === "all" || t.id === selectedTeam)
    .map((t) => ({
      ...t,
      drivers: t.drivers.filter(
        (d) => (!kw || d.name.toLowerCase().includes(kw)) && (!favOnly || favorites.includes(d.name))
      ),
    }))
    .filter((t) => t.drivers.length > 0);

  const visibleDrivers = filteredTeams.flatMap((t) => t.drivers.map((d) => ({ ...d, team: t.name })));

  let resultText = "전체 드라이버가 표시되고 있습니다.";
  if (isFiltering) {
    resultText = visibleDrivers.length > 0
      ? `${visibleDrivers.length}명의 드라이버가 검색되었습니다.`
      : "검색 결과가 없습니다.";
  }

  // ---- 이벤트 핸들러
  const toggleFav = (name) =>
    setFavorites((f) => (f.includes(name) ? f.filter((x) => x !== name) : [...f, name]));
  const reset = () => {
    setKeyword("");
    setSelectedTeam("all");
    setFavOnly(false);
  };
  const openModal = (name) => setSelectedIndex(visibleDrivers.findIndex((d) => d.name === name));
  const closeModal = () => setSelectedIndex(null);
  const move = (dir) =>
    setSelectedIndex((i) => (i + dir + visibleDrivers.length) % visibleDrivers.length);

  const selected = selectedIndex !== null ? visibleDrivers[selectedIndex] : null;

  const renderTeams = (list, extraClass = "") => (
    <div className={`team-container ${extraClass}`}>
      {list.map((t) => (
        <TeamCard key={t.id} team={t} keyword={kw} favorites={favorites} onToggleFav={toggleFav} onOpen={openModal} />
      ))}
    </div>
  );

  const mainTeams = filteredTeams.filter((t) => t.main);
  const moreTeams = filteredTeams.filter((t) => !t.main);

  return (
    <section id="teams" className="section">
      <h2>F1 Teams &amp; Drivers</h2>

      <SearchBar
        keyword={keyword}
        onChange={setKeyword}
        favOnly={favOnly}
        onToggleFav={() => setFavOnly((v) => !v)}
        favCount={favorites.length}
        onReset={reset}
        resultText={resultText}
      />

      <TeamFilter teams={teams} selected={selectedTeam} onSelect={setSelectedTeam} />

      {visibleDrivers.length === 0 && (
        <div className="no-result">
          {favOnly && favorites.length === 0
            ? "즐겨찾기한 드라이버가 없습니다. 카드의 ☆를 눌러 추가해 보세요."
            : "검색 결과가 없습니다."}
        </div>
      )}

      {isFiltering ? (
        // 검색·필터 중에는 일치하는 팀을 한 곳에 모아 보여줌
        renderTeams(filteredTeams, "filtered")
      ) : (
        <>
          {renderTeams(mainTeams)}
          <div className="more-teams">
            <button type="button" className="more-toggle" aria-expanded={showMore} onClick={() => setShowMore((v) => !v)}>
              {showMore ? "접기" : "팀 더보기"}
            </button>
            {showMore && renderTeams(moreTeams, "more-team-container")}
          </div>
        </>
      )}

      {selected && (
        <DriverModal
          driver={selected}
          canMove={visibleDrivers.length > 1}
          onClose={closeModal}
          onPrev={() => move(-1)}
          onNext={() => move(1)}
        />
      )}
    </section>
  );
}
