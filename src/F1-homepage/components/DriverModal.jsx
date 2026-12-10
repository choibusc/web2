import { useEffect } from "react";
import DriverImage from "./DriverImage.jsx";

export default function DriverModal({ driver, canMove, onClose, onPrev, onNext }) {
  // Esc로 닫기, ←/→로 이동, 열려 있는 동안 배경 스크롤 잠금
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (canMove && e.key === "ArrowLeft") onPrev();
      else if (canMove && e.key === "ArrowRight") onNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [canMove, onClose, onPrev, onNext]);

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${driver.name} 상세 정보`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">&times;</button>

        <div className="modal-header">
          <h3>{driver.name}</h3>
        </div>

        <div className="modal-body">
          <div className="modal-image-row">
            {canMove ? (
              <button type="button" className="modal-nav" onClick={onPrev} aria-label="이전 드라이버">‹</button>
            ) : <span className="modal-nav-spacer" />}
            <div className="modal-image-wrap">
              <DriverImage key={driver.name} driver={driver} />
            </div>
            {canMove ? (
              <button type="button" className="modal-nav" onClick={onNext} aria-label="다음 드라이버">›</button>
            ) : <span className="modal-nav-spacer" />}
          </div>

          <div className="modal-info">
            <p><strong>번호 :</strong> <span>{driver.number}</span></p>
            <p><strong>팀 :</strong> <span>{driver.team}</span></p>
            <p><strong>국적 :</strong> <span>{driver.country}</span></p>
            <p><strong>World Champion :</strong> <span>{driver.title}</span>회</p>
            <div className="modal-desc"><p>{driver.description}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
