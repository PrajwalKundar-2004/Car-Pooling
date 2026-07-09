const mongoose = require('mongoose');

const verifiedDriverSchema = new mongoose.Schema(
  {
    licenceNumber: {
      type: String,
      required: true,
      unique: true,
    },
    vehicleNumber: {
      type: String,
      required: true,
    },
    ownerName: {
      type: String,
      required: true,
    },
    verificationStatus: {
      type: String,
      default: 'Verified',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('VerifiedDriver', verifiedDriverSchema);
