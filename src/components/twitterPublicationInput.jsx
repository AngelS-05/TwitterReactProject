import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faImages,
  faGift, 
  faPoll, 
  faFaceSmile,
  faCalendarDays,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

const actionIcons = [
  faImages,
  faGift,
  faPoll,
  faFaceSmile,
  faCalendarDays,
  faLocationDot,
];

const TwitterPublicationInput = () => {
  return (
    <div className="tw-publication-composer">
      <div className="tw-composer-top">
        <img
          src={`https://unavatar.io/juanperez`} 
          alt="Avatar de usuario"
          className="tw-avatar"
        />
        <input
          type="text"
          className="tw-publication-input"
          placeholder="¿Qué está pasando?"
        />
      </div>

      <div className="tw-composer-bottom">
        <div className="tw-action-icons">
          {actionIcons.map((icon, index) => (
            <div key={index} className="tw-icon-button">
              <FontAwesomeIcon icon={icon} />
            </div>
          ))}
        </div>
        <span className="tw-post-buttonC"><button className="tw-post-button">Postear</button></span> 
      </div>
    </div>
  );
};

export default TwitterPublicationInput;