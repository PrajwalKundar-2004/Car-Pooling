const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Ride = require('./models/Ride');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const rides = await Ride.find({});
  console.log('Rides in DB:');
  console.log(JSON.stringify(rides, null, 2));
  process.exit();
}).catch(err => {
  console.error(err);
  process.exit(1);
});
