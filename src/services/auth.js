import crypto from 'node:crypto';
import { Session } from '../models/session.js';
import { FIFTEEN_MINUTES, SEVEN_DAYS } from '../constants/time.js';

export const createSession = async (userId) => {
   return Session.create({
       userId,
       accessToken: crypto.randomUUID(),
       refreshToken: crypto.randomUUID(),
       accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
       refreshTokenValidUntil: new Date(Date.now() + SEVEN_DAYS),
     });
    };


    export const setSessionCookies = (res, session) => {
      const baseOptions = {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      };

      res.cookie('accessToken', session.accessToken, {
        ...baseOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes
      });
      res.cookie('refreshToken', session.refreshToken, {
        ...baseOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      res.cookie('sessionId', session._id, {
        ...baseOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
    };
