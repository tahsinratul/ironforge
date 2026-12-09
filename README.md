<div align="center">

<img src="assets/banner.svg" alt="IRONFORGE - Gym Management Platform" width="100%" />

<br />

**Sell memberships online and run your gym from one dashboard.**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Neon](https://img.shields.io/badge/Neon_DB-Serverless-00E599?style=for-the-badge&logo=neon&logoColor=black)](https://neon.tech/)
[![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)

</div>

<br />

## 💪 About

**IRONFORGE** is a full-stack gym management platform for a single gym. Visitors browse membership plans and pay online, members track their workouts and attendance, trainers assign programs, and admins manage plans, roles and revenue.

## ✨ Features

|                          |                                                                         |
| :----------------------- | :---------------------------------------------------------------------- |
| 🏠 **Public site**       | Animated landing page and membership plans page                         |
| 🔐 **Authentication**    | Email and password sign up and login. New accounts are always members   |
| 🏋️ **Member dashboard**  | Membership status, assigned workouts, attendance check-in and check-out |
| 🧑‍🏫 **Trainer dashboard** | View members and assign workout plans                                   |
| 🛠️ **Admin dashboard**   | Manage user roles, create plans, see subscriptions and revenue          |
| 💳 **Payments**          | Stripe Checkout with a signed webhook that activates the membership     |
| 🛡️ **Role-based access** | Admin, trainer and member permissions enforced on the server            |

## 🧰 Built With

| Tool                                          | Used for                                       |
| :-------------------------------------------- | :--------------------------------------------- |
| [Next.js 15](https://nextjs.org/)             | App Router, server actions and API routes      |
| [React 19](https://react.dev/)                | User interface                                 |
| [TypeScript](https://www.typescriptlang.org/) | Type safety                                    |
| [Tailwind CSS 4](https://tailwindcss.com/)    | Styling                                        |
| [shadcn/ui](https://ui.shadcn.com/)           | Component setup                                |
| [GSAP](https://gsap.com/)                     | Scroll animations                              |
| [Better Auth](https://www.better-auth.com/)   | Authentication                                 |
| [Prisma 7](https://www.prisma.io/)            | Database ORM                                   |
| [PostgreSQL](https://www.postgresql.org/)     | Main relational database                       |
| [Neon](https://neon.tech/)                    | Serverless hosting for the PostgreSQL database |
| [Stripe](https://stripe.com/)                 | Payments and webhooks                          |
| [Zod](https://zod.dev/)                       | Input validation                               |

## 🚀 Quick Start

You need Node.js 20.9+, a [Neon](https://neon.tech/) database and a [Stripe](https://stripe.com/) test account.

```bash
git clone https://github.com/tahsinratul/ironforge.git
cd ironforge
npm install
cp .env.example .env      # fill in your keys
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open **http://localhost:3000**.

<details>
<summary><b>Make yourself an admin</b></summary>

<br />

Register an account, then run:

```bash
npx tsx prisma/promote-user.ts your-email@example.com ADMIN
```

</details>

<details>
<summary><b>Test payments locally</b></summary>

<br />

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the `whsec_...` value into `STRIPE_WEBHOOK_SECRET`, then pay with test card `4242 4242 4242 4242`.

</details>

## 🔗 Links

- 📦 [Repository](https://github.com/tahsinratul/ironforge)
- 🐛 [Report an issue](https://github.com/tahsinratul/ironforge/issues)
- 👤 [Author: tahsinratul](https://github.com/tahsinratul)

<br />

<div align="center">

**Built with 💪 by [tahsinratul](https://github.com/tahsinratul)**

If you like this project, give it a ⭐

</div>
