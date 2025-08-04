import React from 'react';

const MemeCard = ({ meme }) => {
    return (
        <div className="meme-card">
            <img src={meme.image} alt={meme.title} />
            <h3>{meme.title}</h3>
            <p>Submitted by: {meme.user}</p>
            <div className="meme-actions">
                <button>Vote</button>
                <button>Comment</button>
            </div>
        </div>
    );
};

export default MemeCard;