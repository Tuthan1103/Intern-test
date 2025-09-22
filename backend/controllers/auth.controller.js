const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const { sendVerificationEmail } = require('../utils/email');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        if (!user.isVerified) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng xác thực email trước khi đăng nhập'
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Đăng nhập thành công',
            token,
            user: {
                id: user._id,
                email: user.email,
                isVerified: user.isVerified
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi khi đăng nhập'
        });
    }
};

const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        const verificationToken = jwt.sign(
            { email },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );

        const user = new User({
            email,
            password,
            verificationToken
        });

        await user.save();
        try {
            await sendVerificationEmail(email, verificationToken);
            res.status(201).json({
                success: true,
                message: 'Đăng ký thành công. Vui lòng kiểm tra email để xác thực tài khoản.'
            });
        } catch (emailError) {
            await User.deleteOne({ email });
            console.error('Email error:', emailError);
            throw new Error('Không thể gửi email xác thực. Vui lòng thử lại sau.');
        }
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: 'Đã xảy ra lỗi khi đăng ký',
            error: error.message
        });
    }
};

const verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        
        const user = await User.findOne({
            email: decoded.email,
            verificationToken: token
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Token không hợp lệ hoặc đã hết hạn'
            });
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        await user.save();

        res.json({
            success: true,
            message: 'Email đã được xác thực thành công'
        });
    } catch (error) {
        console.error('Verification error:', error);
        res.status(400).json({
            success: false,
            message: 'Token không hợp lệ hoặc đã hết hạn'
        });
    }
};

module.exports = {
    register,
    verifyEmail,
    login
};
