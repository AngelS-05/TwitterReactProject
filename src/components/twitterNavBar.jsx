import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBell, 
  faEnvelope,  
  faUser,
  
} from '@fortawesome/free-regular-svg-icons';

import { faXTwitter,  } from '@fortawesome/free-brands-svg-icons';
import { faEllipsis, 
    faGroupArrowsRotate, 
    faMagnifyingGlass,
    faUserGroup,
    faHouse  
} from '@fortawesome/free-solid-svg-icons';

const TwitterNavbar = ({homeUser, children}) => {
    return (
        <>
        <nav className='tw-navbar'>
            <a href="/" className="tw-navbar-logo">
                <FontAwesomeIcon className='Iconos' icon={faXTwitter} /> 
            </a>
            <a href="/" className="tw-navbar-home">
                <FontAwesomeIcon className='Iconos' icon={faHouse} /><strong>Inicio</strong> 
            </a>
            <a href="/" className='tw-navbar-explore'>
                <FontAwesomeIcon className='Iconos' icon={faMagnifyingGlass} /><small>Explorar</small> 
             </a>
            <a href="/" className='tw-navbar-notifications'>
                <FontAwesomeIcon className='Iconos' icon={faBell} /><small>Notificaciones</small> 
            </a>
            <a href="/" className='tw-navbar-messages'>
                <FontAwesomeIcon className='Iconos' icon={faEnvelope} /><small>Mensajes</small> 
            </a>
            <a href="/" className='tw-navbar-grok'>
                <FontAwesomeIcon className='Iconos' icon={faGroupArrowsRotate} /><small>Grok </small> 
            </a>
            <a href="/" className='tw-navbar-community'>
                <FontAwesomeIcon icon={faUserGroup} /><small>Comunidad</small> 
            </a>
            <a href="/" className='tw-navbar-premium'>
                <FontAwesomeIcon className='Iconos' icon={faXTwitter} /><small>Premium</small> 
            </a>
            <a href="/" className='tw-navbar-profile'>
                <FontAwesomeIcon className='Iconos' icon={faUser} /><small>Perfil</small> 
            </a>
            <a href="/" className='tw-navbar-more'>
                <FontAwesomeIcon className='moreOptions' icon={faEllipsis} /><strong><small> <small>Más opciones</small></small></strong>  
            </a>
            <button className='tw-btnPost'><strong>postear</strong></button>

            <article className='tw-followCard-homeUser'>
                <header className='tw-followCard-header-homeUser'> 
                    <img 
                        src={`https://unavatar.io/${homeUser}`} 
                        alt="Usario Logueado"
                        className='tw-followCard-avatar' 
                    />
                    <div className='tw-followCard-info-homeUser'>    
                        <strong>{children}</strong>
                            <span className='tw-followCard-infoUserName-homeUser'>
                                @{homeUser} 
                            </span>
                    </div>
                    <FontAwesomeIcon icon={faEllipsis} className='ellipsis' />
                </header>
            </article>
        </nav>
        </>
    )
}

export default TwitterNavbar;