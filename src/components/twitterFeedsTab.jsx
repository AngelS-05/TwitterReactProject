import React from 'react';

const FeedTabs = ({ activeTab, onTabClick }) => {
    return (
        <div className="tw-feed-tabs">
            <button 
                className={`tw-tab-button ${activeTab === 'forYou' ? 'active' : ''}`}
                onClick={() => onTabClick('forYou')}
            >
                <span>Para ti</span>
            </button>
            <button 
                className={`tw-tab-button ${activeTab === 'following' ? 'active' : ''}`}
                onClick={() => onTabClick('following')}
            >
                <span>Siguiendo</span>
            </button>
        </div>
    );
};

export default FeedTabs;