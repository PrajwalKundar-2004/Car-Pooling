const mongoose = require('mongoose');
const dotenv = require('dotenv');
const VerifiedDriver = require('./models/VerifiedDriver');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const drivers = await VerifiedDriver.find({});
  console.log('Verified Drivers in DB:');
  console.log(JSON.stringify(drivers, null, 2));
  process.exit();
}).catch(err => {
  console.error(err);
  process.exit(1);
});
