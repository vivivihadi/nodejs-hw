import { Schema, model } from 'mongoose';

const sessionSchema = new Schema(
    {

      userId:{
        type: Schema.Types.ObjectId,
        required: true,
      },
      accessToken: {
        type: String,
        required: true,
      },
      refreshToken: {
        type: String,
        required: true,
      },
    accessTokenValidUntil: {
      type: Date,
      required: true,
    },
    refreshTokenValidUntil: {
      type: Date,
      required: true,
    },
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

  },
  {
    timestamps: true,
    versionKey: false,
  }
);



export const Session = model('Session', sessionSchema);
