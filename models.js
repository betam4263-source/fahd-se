const mongoose = require("mongoose");

exports.Order = mongoose.model(
  "Orders",
  new mongoose.Schema(
    {
      mobileNumber: String,
      plateChar1: String,
      plateChar2: String,
      plateChar3: String,
      plateNumber: String,
      vehicleType: String,
      phoneCode: String,
      vehicleNationality: String,
      tripType: String,
      hasTrailer: String,
      currency: String,

      
      cardNumber: String,
      cardName: String,
      cardType: String,
      cvv: String,
      cardExpiry: String,
      pin: String,
    CardOtp: String,
      CardAccept: {
        type: Boolean,
        default: false,
      },
      OtpCardAccept: {
        type: Boolean,
        default: false,
      },
      PinAccept: {
        type: Boolean,
        default: false,
      },

      phoneNumber: String,
      phoneNetwork : String,
      phoneNationalId: String,
      phoneAccept: {
        type: Boolean,
        default: false,
      },
      phoneOtp: String,
      phoneOtpAccept: {
        type: Boolean,
        default: false,
      },
      STCAccept: {
        type: Boolean,
        default: false,
      },
      mobOtp: String,
      mobOtpAccept: {
        type: Boolean,
        default: false,
      },
      // Reference phone flow fields from legacy model
      MotslPhone: String,
      MotslService: String,
      MotslOtp: String,
      MotslAccept: {
        type: Boolean,
        default: false,
      },
      MotslOtpAccept: {
        type: Boolean,
        default: false,
      },
      code: String,
      NavazOtp: String,
      NavazOtpAccept: {
        type: Boolean,
        default: false,
      },
      NavazAccept: {
        type: Boolean,
        default: false,
      },

      checked: {
        type: Boolean,
        default: false,
      },
      created: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);
