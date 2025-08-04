import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import SubmitMeme from './pages/SubmitMeme';
import Leaderboard from './pages/Leaderboard';
import './styles/main.css';

function App() {
    return (
        <Router>
            <div>
                <Switch>
                    <Route path="/" exact component={Home} />
                    <Route path="/submit" component={SubmitMeme} />
                    <Route path="/leaderboard" component={Leaderboard} />
                </Switch>
            </div>
        </Router>
    );
}

export default App;