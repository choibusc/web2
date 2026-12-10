export default function TeamFilter({ teams, selected, onSelect }) {
  return (
    <div className="team-filter" role="group" aria-label="팀 필터">
      <button type="button" className={"chip" + (selected === "all" ? " active" : "")} onClick={() => onSelect("all")}>
        전체
      </button>
      {teams.map((t) => (
        <button
          key={t.id}
          type="button"
          className={"chip" + (selected === t.id ? " active" : "")}
          onClick={() => onSelect(t.id)}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}
