const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254
    },
    password: {
      type: String,
      required: true,
      select: false
    },
    targetCareer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Career",
      default: null
    },
    savedCareers: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Career"
    }]
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });

userSchema.set("toJSON", {
  transform(_document, returned) {
    delete returned.password;
    delete returned.__v;
    return returned;
  }
});

module.exports = mongoose.model("User", userSchema);
