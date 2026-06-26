import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Scan from './pages/Scan';
import UsersList from './pages/UsersList';

function App() {
    return (
        <div className="app-container">
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/scan" element={<Scan />} />
                    <Route path="/users" element={<UsersList />} />
                </Routes>
            </Router>
        </div>
    );
}

export default App;
