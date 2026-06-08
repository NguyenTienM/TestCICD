const express = require('express');
const app = express();
const PORT = 3000;

// Đường dẫn chính (Root)
app.get('/', (req, res) => {
    res.send('<h1>Chào mừng bạn đến với Server chạy trên Linux!</h1><p>Đây là Node.js + Express.</p>');
});

// Một đường dẫn khác để thử nghiệm
app.get('/api/info', (req, res) => {
    res.json({
        message: "Dữ liệu từ Linux Server",
        status: "Đang chạy mượt mà",
        os: "Ubuntu (WSL2)"
    });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`-----------------------------------------`);
        console.log(`Server đang chạy tại: http://localhost:${PORT}`);
        console.log(`Nhấn Ctrl + C để dừng Server`);
        console.log(`-----------------------------------------`);
        console.log(`Đang khởi động Server...`);
    });
}

module.exports = app;