import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../CSS/login.css';

function EmailVerification() {
    const { token } = useParams();
    const [status, setStatus] = useState({ loading: true, success: false, message: '' });

    useEffect(() => {
        const verifyEmail = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/auth/verify/${token}`, {
                    method: 'GET'
                });

                const data = await response.json();

                if (response.ok) {
                    setStatus({
                        loading: false,
                        success: true,
                        message: data.message || 'Email đã được xác thực thành công!'
                    });
                } else {
                    throw new Error(data.message || 'Xác thực email thất bại');
                }
            } catch (error) {
                setStatus({
                    loading: false,
                    success: false,
                    message: error.message
                });
            }
        };

        verifyEmail();
    }, [token]);

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2>Xác thực Email</h2>
                {status.loading ? (
                    <div className="message">Đang xác thực...</div>
                ) : (
                    <div className={`message ${status.success ? 'success' : 'error'}`}>
                        {status.message}
                        <div className="auth-links" style={{ marginTop: '1rem' }}>
                            <Link to="/login">Quay lại đăng nhập</Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EmailVerification;
