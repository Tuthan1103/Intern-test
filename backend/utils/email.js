const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendVerificationEmail = async (email, token) => {
    const verificationLink = `${process.env.FRONTEND_URL}/verify/${token}`;
    
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Xác thực tài khoản của bạn',
        html: `
            <h1>Xác thực tài khoản</h1>
            <p>Cảm ơn bạn đã đăng ký. Vui lòng click vào link bên dưới để xác thực tài khoản:</p>
            <a href="${verificationLink}">Xác thực tài khoản</a>
            <p>Link này sẽ hết hạn sau 24 giờ.</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email xác thực đã được gửi');
    } catch (error) {
        console.error('Lỗi khi gửi email:', error);
        throw error;
    }
};

module.exports = {
    sendVerificationEmail
};
