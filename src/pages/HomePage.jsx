import { useNavigate } from "react-router";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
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

      <div className="hero-card">
        <div className="hero-badge">GÖREV SENARYOSU // MARS TRANSFERİ</div>

        <h1 className="hero-title">SpaceR</h1>

        <p className="hero-subtitle">
          Görev, uzay istasyonunda başlar. Mars’a transfer sırasında yaşanan
          çarpışma, planlanan yolculuğu hayatta kalma mücadelesine dönüştürür.
        </p>

        <div className="hero-tags">
          <span>İstasyon Ayrılışı</span>
          <span>Derin Uzay Transferi</span>
          <span>Acil İniş Protokolü</span>
        </div>

        <div className="hero-buttons">
          <button className="play-button" onClick={() => navigate("/play")}>
            GÖREVE BAŞLA
          </button>

          <button className="ghost-button">BRİFİNGİ İNCELE</button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;