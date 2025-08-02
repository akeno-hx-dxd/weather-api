import './Navigation.css'

function Navigation({ currentPage, onPageChange }) {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <img 
            src="https://openweathermap.org/img/wn/02d@2x.png" 
            alt="Weather Finder" 
            className="logo-image"
            onError={(e) => {
              e.target.innerHTML = '🌤️';
              e.target.style.display = 'flex';
              e.target.style.alignItems = 'center';
              e.target.style.justifyContent = 'center';
              e.target.style.fontSize = '2rem';
            }}
          />
          <h1 className="logo-text">Weather Finder</h1>
        </div>
        <div className="nav-links">
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onPageChange('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${currentPage === 'docs' ? 'active' : ''}`}
            onClick={() => onPageChange('docs')}
          >
            Docs
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation