import { Link } from "react-router-dom";
import "./Footer.css";

export function Footer() {
  return (
    //  <!-- Footer -->
    <div className="footer">
      <div className="footer-top">Nigeria</div>

      <div className="footer-bottom">
        <div className="left">
          <Link to="#">About</Link>
          <Link to="#">Advertising</Link>
          <Link to="#">Business</Link>
          <Link to="#">How Search works</Link>
        </div>

        <div className="center">
          🍃 Applying AI towards science and the environment
        </div>

        <div className="right">
          <Link to="#">Privacy</Link>
          <Link to="#">Terms</Link>
          <Link to="#">Settings</Link>
        </div>
      </div>
    </div>
  );
}
