import { NextRequest, NextResponse } from 'next/server';
import pool, { initDatabase } from '@/lib/db';

// 初始化数据库（仅在第一次运行时）
let dbInitialized = false;

export async function POST(request: NextRequest) {
  try {
    // 检查数据库连接字符串是否配置
    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { error: '数据库未配置，请在 .env.local 文件中设置 DATABASE_URL' },
        { status: 500 }
      );
    }

    // 初始化数据库表（如果还没有初始化）
    if (!dbInitialized) {
      await initDatabase();
      dbInitialized = true;
    }

    const { email } = await request.json();

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: '请输入有效的邮箱地址' },
        { status: 400 }
      );
    }

    // 插入邮箱到数据库
    const result = await pool.query(
      'INSERT INTO waitlist (email) VALUES ($1) ON CONFLICT (email) DO NOTHING RETURNING *',
      [email.toLowerCase().trim()]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: '该邮箱已经加入等待列表' },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: '成功加入等待列表！', email: result.rows[0].email },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error adding email to waitlist:', error);
    
    // 检查是否是数据库连接错误
    if (error?.code === 'ECONNREFUSED' || error?.code === 'ENOTFOUND') {
      return NextResponse.json(
        { error: '无法连接到数据库，请检查 DATABASE_URL 配置是否正确' },
        { status: 500 }
      );
    }
    
    // 检查是否是数据库认证错误
    if (error?.code === '28P01' || error?.message?.includes('password')) {
      return NextResponse.json(
        { error: '数据库认证失败，请检查 DATABASE_URL 中的用户名和密码' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: '服务器错误，请稍后重试' },
      { status: 500 }
    );
  }
}

