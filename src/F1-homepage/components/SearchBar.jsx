export default function SearchBar({ keyword, onChange, favOnly, onToggleFav, favCount, onReset, resultText }) {
  return (
    <div className="search-area">
      <label htmlFor="driverSearch">Search Driver</label>
      <div className="search-box">
        <input
          type="text"
          id="driverSearch"
          placeholder="드라이버 이름 검색 예: max, leclerc, norris"
          value={keyword}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className={"fav-toggle" + (favOnly ? " on" : "")}
          aria-pressed={favOnly}
          onClick={onToggleFav}
        >
          {favOnly ? "★" : "☆"} 즐겨찾기만 보기 ({favCount})
        </button>
        <button type="button" onClick={onReset}>초기화</button>
      </div>
      <p className="search-result-text">{resultText}</p>
    </div>
  );
}
