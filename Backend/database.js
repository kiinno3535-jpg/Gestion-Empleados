const mongoose = require('mongoose');

const URI = "mongodb+srv://kinno3535:Admin12345@cluster0.wbtjwgi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(URI)
.then(() => console.log("✅ Base de datos conectada"))
.catch(err => console.error("❌ Error:", err));

module.exports = mongoose;