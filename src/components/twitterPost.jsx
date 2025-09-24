import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpFromBracket, faEllipsis, faBookmark, faChartSimple, faComment, faHeart, faArrowsRotate, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num;
};

const TwitterPost = (post) => {
    return (
        <div className="tw-postCard">
            <div className="tw-post-avatar">
                <img src={post.user.avatar} alt={`Avatar de ${post.user.name}`} />
            </div>
            <div className="tw-post-main-content">
                <div className="tw-post-header">
                    <span className="tw-post-user-name">{post.user.name}</span>
                    {post.user.isVerified && <span className="tw-verified-badge"><FontAwesomeIcon icon={faCircleCheck} /></span>}
                    <span className="tw-post-user-handle">{post.user.handle}</span>
                    <span className="tw-post-timestamp">· {post.timestamp}</span>
                    <div className="tw-post-options">
                        <FontAwesomeIcon icon={faEllipsis} />
                    </div>
                </div>
                <p className="tw-post-content-text">{post.content}</p>
                {post.imageUrl && (
                    <div className="tw-post-image-container">
                        <img src={post.imageUrl} alt="Contenido multimedia del post" />
                    </div>
                )}
                <div className="tw-post-actions">
                    <button className="action-button reply">
                        <span className="tw-reactionsIcons coments"><FontAwesomeIcon icon={faComment} /></span>
                        <span className="tw-action-count">{formatNumber(post.stats.coments)}</span>
                    </button>
                    <button className="action-button reply">
                        <span className="tw-reactionsIcons retweets"><FontAwesomeIcon icon={faArrowsRotate} /></span>
                        <span className="tw-action-count">{formatNumber(post.stats.retweets)}</span>
                    </button>
                    <button className="action-button like">
                        <span className="tw-reactionsIcons like"><FontAwesomeIcon icon={faHeart} /></span>
                        <span className="tw-action-count">{formatNumber(post.stats.likes)}</span>
                    </button>
                    <button className="action-button view">
                        <span className="tw-reactionsIcons coments"><FontAwesomeIcon icon={faChartSimple} /></span>
                        <span className="tw-action-count">{formatNumber(post.stats.views)}</span>
                    </button>
                    <div className="actionsButtomsAside">
                        <button className="action-button save">
                            <span className="tw-reactionsIcons coments"><FontAwesomeIcon icon={faBookmark} /></span>
                        </button>
                        <button className="action-button share">
                            <span className="tw-reactionsIcons coments"><FontAwesomeIcon icon={faArrowUpFromBracket} /></span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TwitterPost;