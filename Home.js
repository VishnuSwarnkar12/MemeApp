import React from 'react';
import MemeCard from '../components/MemeCard';

const Home = () => {
    const featuredMemes = [
        // Sample data for featured memes
        { id: 1, title: 'Meme 1', imageUrl: 'path/to/image1.jpg', user: 'User1' },
        { id: 2, title: 'Meme 2', imageUrl: 'path/to/image2.jpg', user: 'User2' },
        { id: 3, title: 'Meme 3', imageUrl: 'path/to/image3.jpg', user: 'User3' },
    ];

    return (
        <div>
            <h1>Welcome to the Meme Competition!</h1>
            <h2>Featured Memes</h2>
            <div className="meme-list">
                {featuredMemes.map(meme => (
                    <MemeCard key={meme.id} title={meme.title} imageUrl={meme.imageUrl} user={meme.user} />
                ))}
            </div>
        </div>
    );
};

export default Home;