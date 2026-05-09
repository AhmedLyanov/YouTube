const MONGODB_URL = process.env.MONGODB_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

if (!MONGODB_URL) {
  throw new Error('MONGODB_URL is required in environment variables');
}

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is required in environment variables');
}

module.exports = {
  MONGODB_URL,
  JWT_SECRET,
  BCRYPT_SALT_ROUNDS,
  JWT_EXPIRES_IN
};