import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { scanUser, clearScannedUser } from '../store/userSlice';

const Scan = () => {
    const [uidInput, setUidInput] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { scannedUser, scanStatus, error } = useSelector((state) => state.users);

    // Clear previous scans when entering page
    useEffect(() => {
        dispatch(clearScannedUser());
    }, [dispatch]);

    const handleScan = () => {
        if (uidInput.trim()) {
            dispatch(scanUser(uidInput));
        }
    };

    return (
        <div className="box">
            <h2>Scan NFC Card</h2>

            <div className="form-group" style={{ textAlign: 'center' }}>
                <input
                    placeholder="Enter or scan UID..."
                    value={uidInput}
                    onChange={(e) => setUidInput(e.target.value)}
                    style={{ width: '80%', marginBottom: '15px' }}
                />
                <button onClick={handleScan} disabled={scanStatus === 'loading'}>
                    {scanStatus === 'loading' ? 'Scanning...' : 'Read Card Data'}
                </button>
            </div>

            {error && <div className="error-msg">{error}</div>}

            {scannedUser && (
                <div className="user-card">
                    <p><b>Name:</b> {scannedUser.name}</p>
                    <p><b>Aadhar:</b> {scannedUser.aadhar}</p>
                    <p><b>PAN:</b> {scannedUser.pan}</p>
                    <p><b>Blood:</b> {scannedUser.blood}</p>
                    <p><b>Phone:</b> {scannedUser.phone}</p>
                    <p><b>Emergency:</b> {scannedUser.emergency}</p>
                </div>
            )}

            <button className="btn-secondary" onClick={() => navigate('/')}>Back to Home</button>
        </div>
    );
};

export default Scan;
