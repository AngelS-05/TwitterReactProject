import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';

const TwitterFollowCard = ({userName, children, initialIsFollowing, verified}) => {

    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
    const text = isFollowing ? 'Siguiendo' : 'Seguir'
    const ButtonClassName = isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button'
    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }
    const verifiedIcon = verified ? <FontAwesomeIcon icon={faCircleCheck} className='tw-Verified'/> : null;

    return (
       <>
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img 
                    className='tw-followCard-avatar'
                    src={`https://unavatar.io/${userName}`} 
                    alt="Avatar de midudev" />
                <div className='tw-followCard-info'>    
                    <strong>{children} {verifiedIcon}</strong>
                    <span className='tw-followCard-infoUserName'>@{userName}</span>
                </div>
            </header>
            
            <aside>
                <button className={ButtonClassName} onClick={handleClick}>
                    <span className='tw-followCard-follow'>{text}</span>
                    <span className='tw-followCard-unFollow'>Dejar de seguir</span>
                </button>
            </aside>
        </article>
       </>
    );

}

export default TwitterFollowCard ;