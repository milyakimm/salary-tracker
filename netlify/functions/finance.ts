import { db } from './db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

const verifyToken = (token?: string) => {
  if (!token) return null;
  try {
    return jwt.verify(token.replace('Bearer ', ''), JWT_SECRET) as { userId: string };
  } catch {
    return null;
  }
};

export const handler = async (event: any) => {
  const user = verifyToken(event.headers.authorization);
  if (!user) return { statusCode: 401, body: 'Unauthorized' };

  const { method } = event;
  const body = JSON.parse(event.body || '{}');
  const { resource, data } = body; // resource: 'income_entries', 'expense_entries', etc.

  try {
    if (method === 'GET') {
      const result = await db.execute({
        sql: `SELECT * FROM ${resource} WHERE user_id = ?`,
        args: [user.userId],
      });
      return { statusCode: 200, body: JSON.stringify(result.rows) };
    }

    if (method === 'POST') {
      // Basic insert
      const columns = Object.keys(data).join(', ');
      const values = Object.values(data);
      const placeholders = values.map(() => '?').join(', ');
      await db.execute({
        sql: `INSERT INTO ${resource} (user_id, ${columns}) VALUES (?, ${placeholders})`,
        args: [user.userId, ...values],
      });
      return { statusCode: 201, body: 'Created' };
    }
    // Implement PUT/DELETE as needed
    return { statusCode: 400, body: 'Method not implemented' };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: 'Error' };
  }
};
