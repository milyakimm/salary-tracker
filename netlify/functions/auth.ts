import { db } from './db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const handler = async (event: any) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  const { action, email, password } = JSON.parse(event.body || '{}');

  try {
    if (action === 'register') {
      const hashedPassword = await bcrypt.hash(password, 10);
      await db.execute({
        sql: 'INSERT INTO users (email, password_hash) VALUES (?, ?)',
        args: [email, hashedPassword],
      });
      return { statusCode: 201, body: JSON.stringify({ message: 'User created' }) };
    }

    if (action === 'login') {
      const result = await db.execute({
        sql: 'SELECT id, password_hash FROM users WHERE email = ?',
        args: [email],
      });
      const user = result.rows[0];
      if (!user || !(await bcrypt.compare(password, user.password_hash as string))) {
        return { statusCode: 401, body: JSON.stringify({ message: 'Invalid credentials' }) };
      }
      
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
      return { statusCode: 200, body: JSON.stringify({ token }) };
    }
    return { statusCode: 400, body: 'Invalid action' };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal Server Error' }) };
  }
};
