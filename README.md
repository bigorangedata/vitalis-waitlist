# Vitalis Waitlist

这是一个使用 Next.js 和 PostgreSQL 构建的等待列表网站。

## 功能特性

- 用户可以在首页输入邮箱地址
- 点击 "Join Waitlist" 按钮加入等待列表
- 邮箱数据存储在 PostgreSQL 数据库中
- 自动去重，防止重复邮箱
- 现代化的响应式UI设计

## 环境配置

在项目根目录创建 `.env.local` 文件，配置 PostgreSQL 数据库连接字符串：

```env
DATABASE_URL=你的数据库连接字符串
```

### 使用云数据库（推荐）

项目已配置为支持云数据库服务，会自动启用SSL连接。以下是常见云数据库服务的配置示例：

#### Supabase
```env
DATABASE_URL=postgresql://postgres:[密码]@[项目].supabase.co:5432/postgres
```

#### Neon
```env
DATABASE_URL=postgresql://[用户]:[密码]@[主机].neon.tech/[数据库]?sslmode=require
```

#### Vercel Postgres
```env
DATABASE_URL=postgres://[用户]:[密码]@[主机]:5432/[数据库]
```

#### 其他云数据库服务
```env
DATABASE_URL=postgresql://用户名:密码@主机:端口/数据库名
```

### 数据库设置

数据库表会在首次运行API时自动创建，无需手动创建表结构。

**注意**：云数据库通常已经提供了连接字符串，直接复制到 `.env.local` 文件即可。

## 开始使用

首先安装依赖：

```bash
npm install
```

然后运行开发服务器：

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

## 项目结构

- `app/page.tsx` - 首页组件，包含邮箱输入表单
- `app/api/waitlist/route.ts` - API路由，处理邮箱提交
- `lib/db.ts` - 数据库连接和初始化配置

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
