import { Pool } from 'pg';

// 检查数据库连接字符串是否配置
if (!process.env.DATABASE_URL) {
  console.error('❌ 错误: DATABASE_URL 环境变量未配置！');
  console.error('请在项目根目录创建 .env.local 文件，并添加:');
  console.error('DATABASE_URL=你的数据库连接字符串');
}

// 创建PostgreSQL连接池（支持云数据库）
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // 云数据库通常需要SSL连接
  ssl: process.env.DATABASE_URL?.includes('localhost') || process.env.DATABASE_URL?.includes('127.0.0.1')
    ? false  // 本地数据库不需要SSL
    : { rejectUnauthorized: false },  // 云数据库需要SSL
});

// 初始化数据库表
export async function initDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS waitlist (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Database table initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

export default pool;

