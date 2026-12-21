
import 'dotenv/config';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import readline from 'node:readline/promises';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
});

client.on('error', (error) => {
  console.error('Database connection error:', error.message);
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  try {
    const email = (
      await rl.question('Enter Super Admin email: ')
    ).trim().toLowerCase();

    const password = await rl.question(
      'Enter a NEW Super Admin password: '
    );

    const fullName = (
      await rl.question('Enter Super Admin full name: ')
    ).trim();

    if (!email || !email.includes('@')) {
      throw new Error('Please enter a valid email.');
    }

    if (password.length < 12) {
      throw new Error('Password must be at least 12 characters.');
    }

    if (!fullName) {
      throw new Error('Full name is required.');
    }

    // Connect only after collecting user input
    await client.connect();

    const existing = await client.query(
      'SELECT id FROM users WHERE role = $1 LIMIT 1',
      ['super_admin']
    );

    if (existing.rows.length > 0) {
      throw new Error('A Super Admin account already exists.');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await client.query(
      `INSERT INTO users
      ("id", "fullName", "email", "passwordHash", "role",
       "accountStatus", "mustChangePassword", "isInitialSuperAdmin")
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        randomUUID(),
        fullName,
        email,
        passwordHash,
        'super_admin',
        'Active',
        true,
        true,
      ]
    );

    console.log('Super Admin account created successfully!');
    console.log('Email:', email);
    console.log('Role: super_admin');

  } catch (error) {
    console.error('Account creation failed:', error.message);
  } finally {
    rl.close();

    if (!client.ended) {
      await client.end().catch(() => {});
    }
  }
}

main();
