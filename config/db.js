const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`تم الاتصال بقاعدة البيانات: ${conn.connection.host}`); // ← تم الاتصال بنجاح
    } catch (error) {
        console.error(`خطأ: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
