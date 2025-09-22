# Authentication System

## Cách chạy project

### Backend

1. Vào thư mục backend:
```bash
cd backend
```

2. Cài đặt các thư viện:
```bash
npm install
```

3. Tạo file `.env` trong thư mục backend với nội dung:
```env
MONGODB_URI=mongodb://localhost:27017/auth-system
JWT_SECRET=your-secret-key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-app-password
```

4. Chạy server:
```bash
npm start
```

### Frontend

1. Mở terminal mới và vào thư mục frontend:
```bash
cd frontend
```

2. Cài đặt các thư viện:
```bash
npm install
```

3. Chạy ứng dụng:
```bash
npm start
```

Frontend sẽ chạy tại `http://localhost:3000` và Backend chạy tại `http://localhost:5000`

### Test Account

1. Tài khảon đăng nhập thành công 
Email: asadasdsadsa@adsdad.com Password: Abc123456

2. Tài khoản đăng nhập thất bại do chưa xác thực mail
Email: jfjfjddhd@adsdad.com Password: Abc1234@

# Intern-test
# Intern-test
