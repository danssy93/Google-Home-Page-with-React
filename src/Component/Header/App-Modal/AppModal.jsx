import React from "react";
import "./AppModal.css";

export const AppModal = React.forwardRef(
  ({ isOpen, onAppClick, onClose }, ref) => {
    const apps = [
      { name: "Account", icon: "fas fa-user-circle" },
      { name: "Drive", icon: "fas fa-hdd" },
      { name: "Business", icon: "fas fa-briefcase" },
      { name: "Gmail", icon: "fas fa-envelope" },
      { name: "YouTube", icon: "fab fa-youtube" },
      { name: "Gemini", icon: "fas fa-gem" },
      { name: "Maps", icon: "fas fa-map-marker-alt" },
      { name: "Search", icon: "fas fa-search" },
      { name: "Calendar", icon: "fas fa-calendar-alt" },
      { name: "News", icon: "far fa-newspaper" },
      { name: "Photos", icon: "fas fa-camera" },
      { name: "Meet", icon: "fas fa-video" },
      { name: "Translate", icon: "fas fa-language" },
      { name: "Video", icon: "fas fa-film" },
      { name: "Sheets", icon: "fas fa-table" },
      { name: "Docs", icon: "fas fa-file-alt" },
      { name: "Slides", icon: "fas fa-presentation" },
      { name: "Google One", icon: "fas fa-star" },
      { name: "Shopping", icon: "fas fa-shopping-cart" },
      { name: "Play-store", icon: "fas fa-play-circle" },
      { name: "Finance", icon: "fas fa-dollar-sign" },
      { name: "Keep", icon: "fas fa-sticky-note" },
      { name: "My Ads", icon: "fas fa-ad" },
      { name: "Classroom", icon: "fas fa-chalkboard-teacher" },
      { name: "Arts & Culture", icon: "fas fa-palette" },
      { name: "Forms", icon: "fas fa-clipboard-list" },
      { name: "Jamboard", icon: "fas fa-pen-fancy" },
    ];

    const handleMoreAppsClick = () => {
      alert("Opening more Google apps...");
      onClose();
    };

    return (
      // <!-- Apps Modal -->
      <>
        <div className={`apps-modal ${isOpen ? "active" : ""}`} ref={ref}>
          <div className="modal-header">
            <h3>Your favorites</h3>
          </div>

          <div className="apps-grid">
            {apps.map((app) => (
              <button
                key={app.name}
                className="app-item "
                onClick={() => onAppClick(app.name)}
              >
                <div className="app-icon">
                  <i className={app.icon}></i>
                </div>
                <span className="app-name">{app.name}</span>
              </button>
            ))}
          </div>

          <div className="more-apps">
            <button className="more-apps-btn" onClick={handleMoreAppsClick}>
              More from Google
            </button>
          </div>
        </div>
      </>
    );
  },
);

AppModal.displayName = "AppModal";
