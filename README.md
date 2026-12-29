\# 🔐 Secure Login System



A web-based authentication application built using \*\*Node.js, Express.js, HTML, CSS, and JavaScript\*\*. This project demonstrates user registration, secure password hashing, session-based authentication, and protected dashboard access.



\## 🚀 Features



\- User Registration

\- User Login and Logout

\- Password Hashing using bcrypt

\- Session-Based Authentication

\- Protected Dashboard

\- Input Validation

\- Authentication Rate Limiting

\- HTTP Security Headers using Helmet

\- Responsive User Interface

\- Local JSON File-Based User Storage



\## 🛠️ Technologies Used



| Technology | Purpose |

|---|---|

| Node.js | Backend Runtime |

| Express.js | Web Framework |

| HTML5 | Frontend Structure |

| CSS3 | User Interface Design |

| JavaScript | Frontend Functionality |

| bcrypt | Password Hashing |

| Express Session | Session Management |

| Helmet | Security Headers |

| Express Rate Limit | Request Rate Limiting |

| Express Validator | Input Validation |



\## 📁 Project Structure



```text

Secure\_Login\_System/

│

├── middleware/

│   └── authMiddleware.js

│

├── models/

│   └── User.js

│

├── routes/

│   └── authRoutes.js

│

├── public/

│   ├── index.html

│   ├── style.css

│   ├── script.js

│   ├── dashboard.html

│   └── dashboard.js

│

├── data/

│   └── users.json

│

├── .env

├── .gitignore

├── package.json

├── package-lock.json

└── server.js

```



\## ⚙️ Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/Lokiyadav59/Secure\_Login\_System.git

```



\### 2. Navigate to the Project



```bash

cd Secure\_Login\_System

```



\### 3. Install Dependencies



```bash

npm install

```



\### 4. Configure Environment Variables



Create a `.env` file:



```env

PORT=5000

SESSION\_SECRET=your\_random\_secret\_key

NODE\_ENV=development

```



Generate a strong session secret before running the application.



\### 5. Start the Application



```bash

npm run dev

```



Or:



```bash

npm start

```



\### 6. Open in Browser



```text

http://localhost:5000

```



\## 🔒 Security Features



\- Passwords are hashed using bcrypt before storage.

\- Session IDs are regenerated after successful login.

\- Protected routes require an authenticated session.

\- Authentication endpoints use rate limiting.

\- Helmet adds HTTP security headers.

\- Input validation helps reject invalid registration and login details.

\- Environment variables are kept out of version control.



\## 🧪 Application Workflow



1\. Open the application.

2\. Register a new account.

3\. Log in using registered credentials.

4\. Access the protected dashboard.

5\. View account information.

6\. Log out securely.



\## 🎯 Project Objective



The main objective of this project is to understand and implement authentication concepts, password protection, session handling, backend routing, and basic web application security using Node.js and Express.js.



\## 🔮 Future Enhancements



\- MongoDB database integration

\- Email verification

\- Password reset functionality

\- Two-Factor Authentication (2FA)

\- Role-Based Access Control

\- Improved production session storage

\- Deployment with secure persistent storage



\## ⚠️ Important Note



This project is intended for learning and demonstration purposes. It currently uses local JSON file storage and Express's default in-memory session store. These are not suitable for production deployment. A production version should use a persistent database, a production-ready session store, and additional protections such as CSRF protection.



\## 👨‍💻 Developer



\*\*MANAMASI VEERA RAGHAVULU\*\*



GitHub: \[Lokiyadav59](https://github.com/Lokiyadav59)



\---



⭐ If you find this project useful, consider giving it a star!

