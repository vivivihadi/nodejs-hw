import crypto from 'node:crypto';
import { Session } from '../models/session.js';

export const createSession = async (userId) => {
   return Session.create({
       userId,
       accessToken: crypto.randomUUID(),
       refreshToken: crypto.randomUUID(),
       accessTokenValidUntil: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
       refreshTokenValidUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
     });
    };


    export const setSessionCookies = (res, Session) => {
      const baseOptions = {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      };

      res.cookie('accessToken', Session.accessToken, {
        ...baseOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes
      });
      res.cookie('refreshToken', Session.refreshToken, {
        ...baseOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      res.cookie('sessionId', Session._id, {
        ...baseOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
    };
