const mongoose = require('mongoose');

const URI = "mongodb+srv://garvitpaliwal89:garvit84@cluster0.o0gaybv.mongodb.net/Hotelmanagement";

mongoose.connect(URI)
  .then(() => {
    console.log('Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });