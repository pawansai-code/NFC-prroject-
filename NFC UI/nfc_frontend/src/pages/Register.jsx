import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, } from '../store/userSlice';

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { registerStatus, error } = useSelector((state) => state.users);

    const [formData, setFormData] = useState({
        uid: '',
        name: '',
        aadhar: '',
        pan: '',
        blood: '',
        phone: '',
        emergency: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(registerUser(formData));
    };

    // Redirect to home on success
    useEffect(() => {
        if (registerStatus === 'succeeded') {
            navigate('/');
            dispatch({ type: 'users/resetRegisterStatus' });
        }
    }, [registerStatus, navigate, dispatch]);

    return (
        <div className="box">
            <h2>Register NFC Card</h2>

            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group full-width">
                        <label>UID (Card Scan)</label>
                        <input name="uid" value={formData.uid} onChange={handleChange} required placeholder="Tap card to input UID..." />
                    </div>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Aadhar Number</label>
                        <input name="aadhar" value={formData.aadhar} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>PAN Card</label>
                        <input name="pan" value={formData.pan} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Blood Group</label>
                        <input name="blood" value={formData.blood} onChange={handleChange} required placeholder="e.g. O+" />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input name="phone" value={formData.phone} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Emergency Contact</label>
                        <input name="emergency" value={formData.emergency} onChange={handleChange} required />
                    </div>
                </div>

                <button type="submit" disabled={registerStatus === 'loading'} style={{ marginTop: '10px' }}>
                    {registerStatus === 'loading' ? 'Saving...' : 'Register Card'}
                </button>
            </form>

            <button className="btn-secondary" onClick={() => navigate('/')}>Back</button>
        </div>
    );
};

export default Register;
