# 🛒 PixelStore – E-Commerce Platform

PixelStore is a full-stack e-commerce web application built to provide users with a smooth online shopping experience. It includes a React frontend, Node.js and Express backend, and a Python-based AI chatbot.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

### AI Chatbot
- Python
- Mistral AI

## ✨ Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Role-based authorization (Admin and User)
- Product listing and management
- Shopping cart
- Wishlist
- User profile management
- Address management
- Payment integration
- Email functionality
- AI-powered chatbot
- Responsive user interface

## 📁 Project Structure

```text
PixelStore/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── database/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── admin/
│   │   ├── assets/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
│
├── ecommerce_chatbot/
│   ├── chatbot.py
│   ├── main.py
│   ├── requirement.txt
│   └── pyproject.toml
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Priyank-tech17/PixelStore.git
```

```bash
cd PixelStore
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your required environment variables.

Configure your MongoDB connection and other API credentials.

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on the local development URL provided by Vite.

### 4. Setup Python AI Chatbot

Open another terminal:

```bash
cd ecommerce_chatbot
```

Install dependencies:

```bash
pip install -r requirement.txt
```

Create a `.env` file and configure your required AI API credentials.

Run the appropriate Python entry-point file:

```bash
python main.py
```

## 🔐 Environment Variables

For security reasons, API keys, database credentials, and other sensitive information are stored in `.env` files.

Never upload `.env` files or expose secret API keys on GitHub.

## 🛠️ Future Improvements

- Improved product recommendations
- Enhanced AI chatbot capabilities
- Order tracking
- Advanced admin dashboard
- Better performance and security

## 👨‍💻 Developer

**Priyank Kansodiya**

GitHub: [Priyank-tech17](https://github.com/Priyank-tech17)

## 📄 License

This project is developed for learning and development purposes.
