import { createClient } from '@libsql/client';
import dotenv from 'dotenv';

dotenv.config();

// Ensure these environment variables are set in your Netlify dashboard
if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
  throw new Error('Missing Turso database environment variables');
}

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});
