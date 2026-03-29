import { useNavigate, useParams } from "react-router";
import { missions } from "../data/missions";

function MissionPage({ progress, completeMission }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const missionId = Number(id);
  const mission = missions.find((item) => item.id === missionId);

  const isUnlocked = (currentId) => {
    if (currentId === 1) return true;
    return progress[currentId - 1] === 100;
  };

  if (!mission) {
    return (
      <div className="mission-page">
        <div className="mission-box">
          <h1>Görev bulunamadı</h1>
          <button className="back-button" onClick={() => navigate("/play")}>
            Geri Dön
          </button>
        </div>
      </div>
    );
  }

  if (!isUnlocked(missionId)) {
    return (
      <div className="mission-page">
        <div className="mission-box">
          <h1>Bu görev kilitli</h1>
          <p>Önce bir önceki görevi %100 tamamlaman gerekiyor.</p>
          <button className="back-button" onClick={() => navigate("/play")}>
            Görevlere Dön
          </button>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    completeMission(missionId);
    navigate("/play");
  };

  return (
    <div className="mission-page">
      <div className="mission-box">
        <div className="mission-box-top">
          <button className="back-button" onClick={() => navigate("/play")}>
            ← Geri
          </button>
        </div>

        <div className="mission-detail-art">
          <img
            src={mission.image}
            alt={mission.title}
            className="mission-detail-image"
          />

          <div className="mission-image-overlay"></div>

          <div className="mission-detail-label">{mission.zone}</div>

          <div className="mission-detail-overlay">
            <span>DOSYA {mission.id}</span>
            <strong>{mission.title}</strong>
          </div>
        </div>

        <h1>{mission.title}</h1>
        <p>{mission.description}</p>

        <p className="mission-note">
          Şimdilik bu alan örnek görev ekranı. Sonra gerçek oyun sahnesi buraya
          gelecek.
        </p>

        <div className="mission-buttons">
          <button className="complete-button" onClick={handleComplete}>
            Test İçin %100 Tamamla
          </button>

          <button className="home-button" onClick={() => navigate("/")}>
            Ana Sayfa
          </button>
        </div>
      </div>
    </div>
  );
}

export default MissionPage;