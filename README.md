<div align="center">

# 💪 IRONFORGE

### Gym Management Platform

A full-stack platform to manage gym memberships, track workouts, handle payments, and streamline gym operations — all from one dashboard.

<br />

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Neon](https://img.shields.io/badge/Neon_DB-Serverless-00E599?style=flat-square&logo=neon&logoColor=black)
![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?style=flat-square&logo=stripe&logoColor=white)

</div>

---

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

cp .env.example .env

# Fill in your environment variables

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

---

<div align="center">

**Built with 💪 by [tahsinratul](https://github.com/tahsinratul)**

If you like this project, give it a ⭐

</div>
