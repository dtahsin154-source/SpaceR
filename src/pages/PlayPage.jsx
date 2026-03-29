import { useNavigate } from "react-router";
import { missions } from "../data/missions";

function PlayPage({ progress }) {
  const navigate = useNavigate();

  const isUnlocked = (missionId) => {
    if (missionId === 1) return true;
    return progress[missionId - 1] === 100;
  };

  return (
    <div className="play-page">
      <div className="page-scene" aria-hidden="true">
        <div className="bg-stars"></div>
        <div className="bg-nebula nebula-a"></div>
        <div className="bg-nebula nebula-b"></div>
        <div className="bg-center-glow"></div>

        <div className="bg-station">
          <div className="bg-station-ring"></div>
          <div className="bg-station-core"></div>
          <div className="bg-station-arm arm-top"></div>
          <div className="bg-station-arm arm-bottom"></div>
          <div className="bg-station-arm arm-left"></div>
          <div className="bg-station-arm arm-right"></div>
          <div className="bg-station-panel panel-left"></div>
          <div className="bg-station-panel panel-right"></div>
          <div className="bg-station-light light-1"></div>
          <div className="bg-station-light light-2"></div>
          <div className="bg-station-light light-3"></div>
        </div>

        <div className="bg-mars"></div>
      </div>

      <div className="play-header">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Geri
        </button>

        <div className="play-header-text">
          <h1>Görev Dosyaları</h1>
          <p>
            Operasyon akışı istasyondan ayrılışla başlar, Mars transferi ve
            çarpışma sonrası acil iniş süreciyle devam eder.
          </p>
        </div>
      </div>

      <div className="missions-grid">
        {missions.map((mission) => {
          const unlocked = isUnlocked(mission.id);

          return (
            <div
              key={mission.id}
              className={`mission-card ${!unlocked ? "locked" : ""}`}
              onClick={() => {
                if (unlocked) navigate(`/mission/${mission.id}`);
              }}
            >
              <div className="mission-art">
                <img
                  src={mission.image}
                  alt={mission.title}
                  className="mission-image"
                />

                <div className="mission-image-overlay"></div>

                <div className="mission-theme-badge">{mission.zone}</div>

                <div className="mission-overlay-text">
                  <span>DOSYA {mission.id}</span>
                  <strong>{mission.title}</strong>
                </div>

                {!unlocked && <div className="lock-overlay">ERİŞİM KİLİTLİ</div>}
              </div>

              <div className="mission-card-body">
                <div className="mission-top">
                  <span className="mission-number">#{mission.id}</span>
                  <span className="mission-progress">
                    %{progress[mission.id] || 0}
                  </span>
                </div>

                <p>{mission.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PlayPage;