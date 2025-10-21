This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## NextJS , JWT and Supabase APP with posts CRUD Functionality
This is a full Stack Next.js application that supports **User Authentication**,   **Profile management**, and **post CRUD** using:
- **Next.js App Router**
- **Supabase(Database)**
- **JSON Web Tokens(JWT)** with **HTTP-only Cookies**
- **React Context (AuthContext)** for global auth state
-**Vanilla CSS** for UI

---
## features

### Authentication
-User Signup
-User login
-secure JWT stored in HTTP only cookie
-AuthContext for Global State
-Logout and auto redirect if not authenticated.

### Posts(CRUD)
-Create posts
-view posts
-edit posts
-delete posts
-only the post creator can edit or delete the posts

### protected routes with JWT authentication
-/profile
-/posts

## project structure
/src
/app
/login/page.jsx
/signup/page.jsx
/profile/page.jsx
/posts/page.jsx
/posts/create/page.jsx
/posts/edit/[id]/page.jsx
/api
/auth
signup.js
login.js
logout.js
profile.js
posts.js
/context
AuthContext.jsx
/styles
globals.css

## environment variables
created aa ".env.local" file.


## screenshots of the output

### signup page
![signup](./screenshots/signup.jpg)

### login page
![login](./screenshots/login.jpg)

### profile
![profile](./screenshots/profile.jpg)

###  posts
![posts](./screenshots/posts.jpg)



