import createHttpError from 'http-errors';
import bcrypt from 'bcrypt';

import { User } from '../models/user.js';
import { Session } from '../models/session.js';
import { createSession, setSessionCookies } from '../services/auth.js';

export const registerUser = async (req, res) => {
 const { email, password } = req.body;
 const existingUser = await User.findOne({ email });
 if (existingUser) {
  throw createHttpError(400, 'User with this email already exists');
 }




  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    email,
    password: hashedPassword,
  });

  const newSession = await createSession(newUser._id);
setSessionCookies(res, newSession);

  res.status(201).json(newUser);
};

export const loginUser = async (req, res) => {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) {
  throw createHttpError(401, 'Invalid email or password');
}
const isValidPassword = await bcrypt.compare(password, user.password);
if (!isValidPassword) {
  throw createHttpError(401, 'Invalid email or password');
}
await Session.deleteOne({ userId: user._id }); // Invalidate previous sessions
// Create a new session and cookie for the user
 const newSession = await createSession(user._id);
setSessionCookies(res, newSession);


res.status(200).json(user);
};
export const logoutUser = async (req, res) => {
const { sessionId } = req.cookies;
if (sessionId) {

await Session.deleteOne({ _id: sessionId });
}
 // Invalidate the current session
res.clearCookie('accessToken');
res.clearCookie('refreshToken');
res.clearCookie('sessionId');
res.status(204).send();
};

export const refreshUserSession = async (req, res) => {
const { refreshToken, sessionId } = req.cookies;
if (!refreshToken || !sessionId) {
  throw createHttpError(401, 'Bad session');
}

const session = await Session.findOne({ _id: sessionId, refreshToken });
if (!session) {
  throw createHttpError(401, 'Bad session');
}

const isTokenExpired = new Date() > session.refreshTokenValidUntil;
if (isTokenExpired) {
  await Session.deleteOne({ _id: sessionId });
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  res.clearCookie('sessionId');
  throw createHttpError(401, 'Bad session');
}
await Session.deleteOne({ _id: sessionId });
const newSession = await createSession(session.userId);
setSessionCookies(res, newSession);

  res.status(200).json({ message: 'Session refreshed successfully' });
};
