import { Link } from "react-router-dom";
import "./Body.css"; // make sure this file exists

export function Body() {
  return (
    <div className="main">
      <div className="logo-text">
        <span>G</span>
        <span>o</span>
        <span>o</span>
        <span>g</span>
        <span>l</span>
        <span>e</span>
      </div>

      {/* <img
        src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
        alt="Google Logo"
        className="logo"
      /> */}

      <div className="search-box">
        <span className="icon plus">+</span>
        <input type="text" />
        <div className="search-icons">
          <span className="icon">🎤</span>
          <span className="icon">📷</span>
        </div>
        <button className="ai-btn">AI Mode</button>
      </div>

      <div className="buttons">
        <button>Google Search</button>
        <button>I'm Feeling Lucky</button>
      </div>

      <p className="languages">
        Google offered in:
        <Link to="#"> Hausa</Link>
        <Link to="#"> Igbo</Link>
        <Link to="#"> Èdè Yorùbá</Link>
        <Link to="#"> Nigerian Pidgin</Link>
      </p>
    </div>
  );
}
