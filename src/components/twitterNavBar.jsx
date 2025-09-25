import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faEnvelope,
  faUser,
} from "@fortawesome/free-regular-svg-icons";

import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import {
  faEllipsis,
  faGroupArrowsRotate,
  faMagnifyingGlass,
  faUserGroup,
  faHouse,
  faFeatherPointed,
} from "@fortawesome/free-solid-svg-icons";

const TwitterNavbar = ({ homeUser, children }) => {
  return (
    <>
      <nav className="tw-navbar">
        <div className="tw-navbar-links">
          <div className="tw-navbar-logo">
            <span><FontAwesomeIcon className="Iconos" icon={faXTwitter} /></span>
          </div>
          <a href="/" className="tw-navbarIcons home">
            <FontAwesomeIcon className="Iconos" icon={faHouse} />
            <span className="nav-text">
              <strong>Inicio</strong>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons explore">
            <FontAwesomeIcon className="Iconos" icon={faMagnifyingGlass} />
            <span className="nav-text">
              <small>Explorar</small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons notifications">
            <FontAwesomeIcon className="Iconos" icon={faBell} />
            <span className="nav-text">
              <small>Notificaciones</small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons messages">
            <FontAwesomeIcon className="Iconos" icon={faEnvelope} />
            <span className="nav-text">
              <small>Mensajes</small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons grok">
            <FontAwesomeIcon className="Iconos" icon={faGroupArrowsRotate} />
            <span className="nav-text">
              <small>Grok </small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons community">
            <FontAwesomeIcon icon={faUserGroup} />
            <span className="nav-text">
              <small>Comunidad</small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons premium">
            <FontAwesomeIcon className="Iconos" icon={faXTwitter} />
            <span className="nav-text">
              <small>Premium</small>{" "}
            </span>
          </a>
          <a href="/" className="tw-navbarIcons profile">
            <FontAwesomeIcon className="Iconos" icon={faUser} />
            <span className="nav-text">
              <small>Perfil</small>
            </span>
          </a>
          <a href="/" className="tw-navbarIcons more">
            <FontAwesomeIcon className="moreOptions" icon={faEllipsis} />
            <span className="nav-text">
              <strong>
                <small>
                  <small>Más opciones</small>
                </small>
              </strong>
            </span>
          </a>
          <button className="tw-btnPost">
            <strong>postear</strong>
          </button>
          <button className="tw-mobilebtnPost">
            <span className="mobilebtnpostIcon"><FontAwesomeIcon icon={faFeatherPointed} /></span>
          </button>
        </div>

        <article className="tw-followCard-homeUser">
          <header className="tw-followCard-header-homeUser">
            <img
              src={`https://unavatar.io/${homeUser}`}
              alt="Usario Logueado"
              className="tw-followCard-avatar"
            />
            <div className="tw-followCard-info-homeUser">
              <strong>{children}</strong>
              <span className="tw-followCard-infoUserName-homeUser">
                @{homeUser}
              </span>
            </div>
            <span className="nav-text">
                <FontAwesomeIcon icon={faEllipsis} className="ellipsis" />
            </span>
          </header>
        </article>
      </nav>
    </>
  );
};

export default TwitterNavbar;
