import DriverImage from "./DriverImage.jsx";

// 검색어와 일치하는 글자를 강조
function highlight(name, keyword) {
  if (!keyword) return name;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return name.split(new RegExp(`(${escaped})`, "gi")).map((part, i) =>
    i % 2 === 1 ? <mark key={i} className="hl">{part}</mark> : part
  );
}

export default function DriverCard({ driver, keyword, isFav, onToggleFav, onOpen }) {
  const open = () => onOpen(driver.name);
  return (
    <div
      className={"team-driver" + (keyword ? " match-driver" : "")}
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
    >
      <div className="driver-photo"><DriverImage driver={driver} /></div>
      <p className="driver-number">{driver.number}</p>
      <h4>{highlight(driver.name, keyword)}</h4>
      <button
        type="button"
        className={"fav-btn" + (isFav ? " on" : "")}
        aria-label={`${driver.name} 즐겨찾기 ${isFav ? "해제" : "추가"}`}
        aria-pressed={isFav}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFav(driver.name);
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {isFav ? "★" : "☆"}
      </button>
    </div>
  );
}
