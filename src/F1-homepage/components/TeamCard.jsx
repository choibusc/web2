import DriverCard from "./DriverCard.jsx";

export default function TeamCard({ team, keyword, favorites, onToggleFav, onOpen }) {
  return (
    <article className={`team-card ${team.className}`}>
      <h3><a href={team.url} target="_blank" rel="noreferrer">{team.name}</a></h3>
      <div className="driver-list">
        {team.drivers.map((d) => (
          <DriverCard
            key={d.name}
            driver={d}
            keyword={keyword}
            isFav={favorites.includes(d.name)}
            onToggleFav={onToggleFav}
            onOpen={onOpen}
          />
        ))}
      </div>
    </article>
  );
}
