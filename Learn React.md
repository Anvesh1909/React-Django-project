

---

## 🧩 **JWT Authentication – Overview**

### 🔹 What is JWT?

* **JWT (JSON Web Token)** is used for secure user authentication between frontend and backend.
* It ensures that the user stays logged in without storing passwords.

### 🔹 How it works:

1. **User logs in →** Backend verifies credentials.
2. **Backend generates a token →** Sends it to frontend.
3. **Frontend stores the token →** Usually in `localStorage` or `sessionStorage`.
4. Whenever a **protected API** is called, the frontend sends the token in the **Authorization header**.

   ```
   Authorization: Bearer <token>
   ```
5. **Backend verifies token** and allows or denies access.

---

## 🔐 **Access Token vs Refresh Token**

| Type              | Expiry                    | Purpose                                                |
| ----------------- | ------------------------- | ------------------------------------------------------ |
| **Access Token**  | Short (e.g. 5–10 minutes) | Used for accessing protected APIs                      |
| **Refresh Token** | Long (e.g. 15 days)       | Used to get new access tokens when the old one expires |

### 🔁 Token Renewal Process

1. When **access token expires**, frontend sends **refresh token** to backend.
2. Backend **verifies refresh token** and issues **new access + refresh tokens**.
3. Frontend **stores** the new tokens again.

---

## ⚙️ **Backend Configuration (Django + DRF + SimpleJWT)**

### **Install dependencies**

```bash
pip install djangorestframework djangorestframework-simplejwt django-cors-headers
```

### **settings.py**

```python
from datetime import timedelta

INSTALLED_APPS = [
    ...
    'corsheaders',
    'rest_framework',
    'rest_framework_simplejwt.token_blacklist'
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    ...
]

CORS_ORIGIN_ALLOW_ALL = True  # or specify allowed origins

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
}

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=10),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=1),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
}
```

---

## ⚙️ **Frontend Setup (React + Axios + JWT)**

### **Install dependencies**

```bash
npm i axios jwt-decode react-router-dom
```

---

## 📦 **Token Storage**

Store tokens after login:

```js
localStorage.setItem("access", response.data.access);
localStorage.setItem("refresh", response.data.refresh);
```

Retrieve when needed:

```js
const accessToken = localStorage.getItem("access");
```

---

## 🧠 **Axios Interceptor for Token Refresh**

The interceptor automatically:

* Adds the `Authorization` header for every request.
* Refreshes the token if expired.
* Updates localStorage with new tokens.

```js
import axios from "axios";
import jwtDecode from "jwt-decode";

const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use(async (req) => {
  let access = localStorage.getItem("access");
  let refresh = localStorage.getItem("refresh");

  if (access) {
    const decoded = jwtDecode(access);
    const now = Date.now() / 1000;

    if (decoded.exp < now) {
      // access token expired → use refresh token
      try {
        const response = await axios.post("http://127.0.0.1:8000/api/token/refresh/", {
          refresh,
        });
        localStorage.setItem("access", response.data.access);
        req.headers.Authorization = `Bearer ${response.data.access}`;
      } catch (error) {
        console.error("Token refresh failed");
        localStorage.clear();
        window.location.href = "/login";
      }
    } else {
      req.headers.Authorization = `Bearer ${access}`;
    }
  }
  return req;
});

export default axiosInstance;
```

---

## 🧭 **React Router DOM Integration**

### **Protected Routes**

Use a wrapper to protect routes that need authentication.

```js
import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
```

### **Usage Example**

```js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
```

---

## 🧾 **Summary Notes**

| Concept              | Description                                                |
| -------------------- | ---------------------------------------------------------- |
| **JWT**              | Secure token used for authentication                       |
| **Access Token**     | Short-lived token used for API requests                    |
| **Refresh Token**    | Long-lived token used to generate new access token         |
| **Interceptor**      | Automatically adds Authorization header & refreshes tokens |
| **React Router DOM** | Protects routes using `PrivateRoute`                       |
| **Django SimpleJWT** | Handles JWT creation, validation & refresh on backend      |

---

