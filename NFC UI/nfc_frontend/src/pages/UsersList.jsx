import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUsers } from '../store/userSlice';

const UsersList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { list, status, error } = useSelector((state) => state.users);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchUsers());
        }
    }, [status, dispatch]);

    const handleRefresh = () => {
        dispatch(fetchUsers());
    }

    return (
        <div className="box" style={{ width: '800px', maxWidth: '95vw' }}>
            <h2>Registered NFC Users</h2>

            {status === 'loading' && <p>Loading users from database...</p>}
            {status === 'failed' && <div className="error-msg">{error}</div>}

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>UID</th>
                            <th>Name</th>
                            <th>Aadhar</th>
                            <th>PAN</th>
                            <th>Blood</th>
                            <th>Phone</th>
                            <th>Emergency</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((user) => (
                            <tr key={user.uid}>
                                <td>{user.uid}</td>
                                <td>{user.name}</td>
                                <td>{user.aadhar}</td>
                                <td>{user.pan}</td>
                                <td>{user.blood_group}</td>
                                <td>{user.phone}</td>
                                <td>{user.emergency_contact}</td>
                            </tr>
                        ))}

                        {(list.length === 0 && status === 'succeeded') && (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center' }}>No users registered yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button onClick={handleRefresh}>Refresh List</button>
                <button className="btn-secondary" style={{ marginTop: '0' }} onClick={() => navigate('/')}>Back</button>
            </div>

        </div>
    );
};

export default UsersList;
