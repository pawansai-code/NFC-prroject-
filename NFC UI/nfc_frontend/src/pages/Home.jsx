import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="box">
            <h1>NFC Identity System</h1>
            <p>Modern identity management powered by React & Django.</p>

            <div className="nav-links">
                <button onClick={() => navigate('/register')}>Register New Card</button>
                <button onClick={() => navigate('/scan')}>Read NFC Card</button>
                <button onClick={() => navigate('/users')}>View Registered Users</button>
            </div>
        </div>
    );
};

export default Home;
