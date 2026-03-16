const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('جاري محاولة الاتصال بـ MongoDB Atlas...');
    console.log('MONGO_URI المستخدم:', process.env.MONGO_URI);  // ← للتأكد من القراءة

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('تم الاتصال بقاعدة البيانات بنجاح ✅');
  } catch (err) {
    console.error('فشل الاتصال بقاعدة البيانات ❌');
    console.error('السبب:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;