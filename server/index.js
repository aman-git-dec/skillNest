const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');



dotenv.config();

const authRoutes = require('./routes/auth.js');
const courseRoutes = require('./routes/courses.js');
const enrollRoutes = require('./routes/enroll.js');


const app = express();

//middleware
app.use(cors());
app.use(express.json());

//ROUTES
app.use('/api/auth',authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enroll', enrollRoutes);

//connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log('connected to mongoDB');
})
.catch((error) => {
    console.error("error connnecting mongoDB : ",error);
})

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`);
});