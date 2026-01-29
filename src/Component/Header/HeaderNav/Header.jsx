import { Link } from "react-router-dom";
import "./Header.css";
import { AppModal } from "../App-Modal/AppModal.jsx";
import { useState, useRef, useEffect } from "react";

export function Header() {
  const [isAppsMenuOpen, setIsAppsMenuOpen] = useState(false);
  const appsMenuRef = useRef(null);
  const appsIconRef = useRef(null);

  const toggleAppsMenu = (e) => {
    e.stopPropagation();
    setIsAppsMenuOpen(!isAppsMenuOpen);
  };

  const closeAppsMenu = () => {
    setIsAppsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        appsMenuRef.current &&
        !appsMenuRef.current.contains(e.target) &&
        appsIconRef.current &&
        !appsIconRef.current.contains(e.target)
      ) {
        closeAppsMenu();
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleAppClick = (appName) => {
    alert(`Opening ${appName}`);
    closeAppsMenu();
  };

  return (
    <div className="top-header">
      <div className="header-right">
        <Link to="#">Gmail</Link>
        <Link to="#">Images</Link>

        {/* <!-- Google apps icon --> */}
        <div className="apps-icon" ref={appsIconRef} onClick={toggleAppsMenu}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <AppModal
          ref={appsMenuRef}
          isOpen={isAppsMenuOpen}
          onAppClick={handleAppClick}
          onClose={closeAppsMenu}
        />

        {/* <!-- Profile circle --> */}
        <div className="profile">O</div>
      </div>
    </div>
  );
}
