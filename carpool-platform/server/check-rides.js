require('dotenv').config();
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI).then(async () => {
  require('./models/User');
  const Ride = require('./models/Ride');
  const rides = await Ride.find({ $or: [{ driver: '6a4f3bfb69f17ad385ee52cb' }, { 'passengers.user': '6a4f3bfb69f17ad385ee52cb' }] }).populate('driver').populate('passengers.user');
  console.log(JSON.stringify(rides, null, 2));
  process.exit();
});
