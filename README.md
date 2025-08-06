# 🔐 React Protected Routing with Redux + sessionStorage

This project implements a simple and secure **login system** using **React**, **Redux Toolkit**, and **React Router v6**, with session-based persistence. It restricts access to the Dashboard for unauthorized users and prevents access to login/signup once authenticated.

---

## ✅ Features

* 🔒 Protected routes using `ProtectedRoute.tsx`
* 🚫 Prevents logged-in users from accessing `/login` or `/sign-up`
* 🧠 Redux Toolkit for state management
* 💾 sessionStorage to persist login across refresh
* 🧭 React Router v6 for navigation and route protection
* ✅ Logout resets Redux and session storage cleanly

---

## 🚦 Auth Flow Summary

| Action                            | Result                                     |
| --------------------------------- | ------------------------------------------ |
| Login as `admin/admin`            | Redirects to `/dashboard`                  |
| Access `/dashboard` without login | Redirects to `/login`                      |
| Try opening `/login` after login  | Redirects to `/dashboard`                  |
| Logout                            | Redirects to `/login`, clears session data |

---

## 🧪 Sample Credentials

```txt
Username: venkat  
Password: 12345
```

---

## 🔑 Session Storage Keys

| Key         | Description         |
| ----------- | ------------------- |
| `userToken` | Stores user object  |
| `username`  | (Optional) Username |

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/venkatkzy/login-page

# 2. Install dependencies
npm install

# 3. Start the app
npm run dev
```

---

## 🔧 Future Enhancements

* 🔐 Functional signup page with validation
* 💡 Role-based access control
* 🌐 Backend token validation
* 🌙 UI improvements and dark mode

