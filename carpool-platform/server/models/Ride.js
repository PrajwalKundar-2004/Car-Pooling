const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    origin: {
      type: String,
      required: [true, 'Please provide an origin'],
    },
    destination: {
      type: String,
      required: [true, 'Please provide a destination'],
    },
    date: {
      type: Date,
      required: [true, 'Please provide a date'],
    },
    time: {
      type: String,
      required: [true, 'Please provide a departure time'],
    },
    availableSeats: {
      type: Number,
      required: [true, 'Please specify available seats'],
      min: 1,
      max: 8,
    },
    pricePerSeat: {
      type: Number,
      required: [true, 'Please specify price per seat'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
    // We can add passengers who booked this ride later
    passengers: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        seatsBooked: Number,
        tripVerificationCode: {
          type: String,
        },
        verificationStatus: {
          type: String,
          enum: ['Pending', 'Verified'],
          default: 'Pending',
        },
        paymentStatus: {
          type: String,
          enum: ['Pending', 'Paid', 'Failed'],
          default: 'Pending',
        }
      }
    ]
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Ride', rideSchema);
