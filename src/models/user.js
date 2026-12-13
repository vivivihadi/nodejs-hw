import { Schema, model } from 'mongoose';

const userSchema = new Schema(
    {
    username: {
      type: String,
      trim: true,

    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,

    },
     avatar: {
      type: String,
      required: false,
      default: "https://ac.goit.global/fullstack/react/default-avatar.jpg",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);
userSchema.pre('save', function () {

  if (!this.username) {
    this.username = this.email;
  }
  });

userSchema.methods.toJSON = function () {
  const object = this.toObject();
  delete object.password;
  return object;
};


export const User = model('User', userSchema);
