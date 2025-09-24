import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelopeCircleCheck, faAnglesUp, faAnglesDown, faComment } from '@fortawesome/free-solid-svg-icons';

const TwitterChatSection = ({ isExpanded, onToggleExpansion }) => {
  return (
    <div className={`chat-section-container ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="chat-header" onClick={onToggleExpansion}>
        <div className="chat-title-wrapper">
          <h3 className="chat-title">Mensajes</h3>
        </div>
        <div className="chat-icons">
          <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="new-message-icon" />
          <FontAwesomeIcon icon={isExpanded ? faAnglesDown : faAnglesUp} className="toggle-icon" />
        </div>
      </div>

      {isExpanded && (
        <div className="chat-body">
          <a href="#" className="chat-link">
            <FontAwesomeIcon icon={faComment} /> Chatear
          </a>
        </div>
      )}
    </div>
  );
};

export default TwitterChatSection;