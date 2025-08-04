import React, { useState } from 'react';

const SubmitMeme = () => {
    const [image, setImage] = useState('');
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic to handle meme submission goes here
        console.log('Meme submitted:', { image, title });
    };

    return (
        <div>
            <h1>Submit Your Meme</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Meme Title:</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="image">Meme Image URL:</label>
                    <input
                        type="url"
                        id="image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit Meme</button>
            </form>
        </div>
    );
};

export default SubmitMeme;