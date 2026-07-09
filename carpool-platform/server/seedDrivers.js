const mongoose = require('mongoose');
const dotenv = require('dotenv');
const VerifiedDriver = require('./models/VerifiedDriver');

dotenv.config();

const sampleDrivers = [
  {
    licenceNumber: 'KA0120230001234',
    vehicleNumber: 'KA19AB1234',
    ownerName: 'Rahul Kumar',
    verificationStatus: 'Verified'
  },
  {
    licenceNumber: 'KA0520220015678',
    vehicleNumber: 'KA05CD5678',
    ownerName: 'Priya Sharma',
    verificationStatus: 'Verified'
  },
  {
    licenceNumber: 'MH1420220012345',
    vehicleNumber: 'MH12DE5678',
    ownerName: 'Amit Patil',
    verificationStatus: 'Verified'
  }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('MongoDB Connected');
  await VerifiedDriver.deleteMany(); // Clear existing
  await VerifiedDriver.insertMany(sampleDrivers);
  console.log('Sample drivers inserted');
  process.exit();
}).catch(err => {
  console.error(err);
  process.exit(1);
});
