const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const indexes = await User.collection.getIndexes();
  console.log('User Collection Indexes:');
  console.log(JSON.stringify(indexes, null, 2));
  process.exit();
}).catch(err => {
  console.error(err);
  process.exit(1);
});
