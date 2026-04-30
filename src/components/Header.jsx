import "./Header.css";

function Header({ total, passCount, failCount, avgScore }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo-block">
          <span className="logo-bracket">[</span>
          <span className="logo-text">SYS</span>
          <span className="logo-bracket">]</span>
        </div>
        <div className="title-block">
          <p className="header-sub">◈ NEURAL ACADEMY — ASSESSMENT MODULE v3.0 ◈</p>
          <h1 className="header-title">
            STUDENT <span className="neon-cyan">SCORE</span>BOARD
          </h1>
          <div className="header-line" />
        </div>
        <div className="status-block">
          <span className="status-dot" />
          <span className="status-text">LIVE</span>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">ENROLLED</span>
          <span className="stat-value cyan">{total}</span>
        </div>
        <div className="stat-divider">◆</div>
        <div className="stat-card">
          <span className="stat-label">PASSED</span>
          <span className="stat-value green">{passCount}</span>
        </div>
        <div className="stat-divider">◆</div>
        <div className="stat-card">
          <span className="stat-label">FAILED</span>
          <span className="stat-value red">{failCount}</span>
        </div>
        <div className="stat-divider">◆</div>
        <div className="stat-card">
          <span className="stat-label">AVG SCORE</span>
          <span className="stat-value yellow">{avgScore}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;