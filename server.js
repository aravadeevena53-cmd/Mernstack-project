const mongoose = require('mongoose');
const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
const adminRoutes = require('./routes/admin'); // correct path
app.use('/api/admin', adminRoutes);

const studentRoutes = require('./routes/student');
app.use('/api/students', studentRoutes);

const companyRoutes = require('./routes/company');
app.use('/api/companies', companyRoutes);

// Latest Mongoose connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('Campus Drive Portal Backend Running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
