import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGroupArrowsRotate, faBolt, faChevronDown, faGhost, faClockRotateLeft, faArrowUpRightFromSquare, faPaperclip, faArrowUp, faImages, faPaintbrush } from '@fortawesome/free-solid-svg-icons';

const TwitterGrokButton = ({ isGrokVisible, onToggleGrok, isChatExpanded }) => {
    const buttonClass = `tw-grokButton${isChatExpanded && !isGrokVisible ? ' chat-open' : ''}`;

    return (
        <>
            {!isGrokVisible && (
                <button className={buttonClass} onClick={onToggleGrok}>
                    <FontAwesomeIcon icon={faGroupArrowsRotate} />
                </button>
            )}
            {isGrokVisible && (
                <section className='tw-grokSection'>
                    <div className="tw-grok-TopOptions">
                        <div className="tw-grok-TopOptions-left">
                            <a href="#" className="tw-grok-TopOption-item tw-grok-TopOption-fast">
                                <FontAwesomeIcon icon={faBolt} /> Rápido <FontAwesomeIcon icon={faChevronDown} className='tw-grok-down-item'/> 
                            </a> 
                        </div>
                        <div className="tw-grok-TopOptions-right">
                            <a href="#" className="tw-grok-TopOption-item">
                                <FontAwesomeIcon icon={faGhost} />
                            </a>
                            <a href="#" className="tw-grok-TopOption-item">
                                <FontAwesomeIcon icon={faClockRotateLeft} />
                            </a>
                            <a href="#" className="tw-grok-TopOption-item">
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                            </a>
                            <a href="#" className="tw-grok-CloseButton" onClick={onToggleGrok}>
                                <FontAwesomeIcon icon={faChevronDown} />
                            </a>
                        </div>
                    </div>
                    <div className="tw-grok-Title">
                        <h1>¿En qué puedo ayudarte hoy?</h1>
                    </div>
                    <div className='tw-grok-ChatInputContainer'>
                        <i className='tw-grok-PaperclipIcon'><FontAwesomeIcon icon={faPaperclip} /></i>
                        <input type="text" placeholder="Pregunta cualquier cosa" className='tw-grok-ChatInput' />
                        <button className='tw-grok-SendButton'><FontAwesomeIcon icon={faArrowUp} /></button>
                    </div>
                    <div className="tw-grok-ActionButtons">
                        <button className='tw-grok-ImageActionButton'><FontAwesomeIcon icon={faImages} /> Crea imágenes</button>
                        <button className='tw-grok-ImageActionButton'><FontAwesomeIcon icon={faPaintbrush} /> Editar imagen</button>
                    </div>
                </section>
            )}
        </>
    );
}

export default TwitterGrokButton;