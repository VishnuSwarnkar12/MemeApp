import React from 'react';

const Leaderboard = () => {
    const topMemes = [
        { id: 1, title: 'Meme 1', votes: 100 },
        { id: 2, title: 'Meme 2', votes: 90 },
        { id: 3, title: 'Meme 3', votes: 80 },
        // Add more memes as needed
    ];

    return (
        <div>
            <h1>Leaderboard</h1>
            <ul>
                {topMemes.map(meme => (
                    <li key={meme.id}>
                        {meme.title} - {meme.votes} votes
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Leaderboard;