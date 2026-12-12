#  Recify – AI-Powered Recipe Sharing Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" height="32"  alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-20232A?style=for-the-badge&logo=nodedotjs&logoColor=68A063" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-20232A?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/MongoDB-20232A?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Gemini_AI-20232A?style=for-the-badge&logo=googlegemini&logoColor=8E75B2" alt="Gemini AI"/>
</p>

**Recify** is a full-stack recipe management and sharing application built using the **MERN Stack**. It allows users to discover, create, manage, and share delicious recipes with a community of food lovers.

Recify also integrates **Google Gemini AI** to help users generate engaging recipe descriptions, making recipe creation easier and faster.

---

## ✨ Features

- 🔐 **User Authentication:** Secure user registration and login with JWT authentication.
- 📝 **Recipe Management:** Create, view, update, and delete recipes.
- 🌍 **Recipe Sharing:** Share your favorite recipes with the community.
- 🤖 **AI-Powered Description Generation:** Generate engaging recipe descriptions using Google's Gemini AI.
- 🖼️ **Image Uploads:** Upload recipe images using Cloudinary.
- 🔎 **Recipe Search:** Search for recipes by name.
- 🏷️ **Category Filtering:** Browse recipes by Breakfast, Lunch, Dinner, Dessert, Snacks, Drinks, and Vegetarian categories.
- 👨‍🍳 **My Recipes:** Manage your own uploaded recipes.
- 📖 **Recipe Details:** View recipe descriptions, ingredients, and cooking instructions.
- 📱 **Responsive UI:** Responsive interface for desktop, tablet, and mobile devices.
- ⚡ **Loading & Error Handling:** Handle API requests with appropriate loading and error states.

---

## 🛠️ Technologies Used

### 🎨 Frontend
- React.js
- JavaScript
- HTML5
- Tailwind CSS 
- Axios 

### ⚙️ Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Cloudinary
- Google Gemini AI API

### 🔧 Tools & Services
- Git & GitHub
- npm
- Cloudinary
- Google AI Studio

---

## 📸 Screenshots

### 🏠 Home Page

Explore popular recipes and browse different food categories.

![Recify Home Page](./screenshots/home.png)


### 🍲 All Recipes

Discover recipes, search for specific dishes, and filter recipes by category.

![All Recipes](./screenshots/recipes.png)


### 📖 Recipe Details

View complete recipe information, including ingredients and cooking instructions.

![Recipe Details](./screenshots/recipe-details.png)


### 🤖 AI Recipe Description Generator

Create and share recipes, and use AI to generate engaging recipe descriptions.

![AI Recipe Description Generator](./screenshots/ai-recipe-des-generator.png)

---

## 🔗 API Endpoints

Recify uses a RESTful API architecture to handle authentication, recipe management, and AI-powered functionality.

**Example endpoint structure:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/recipes/getAll-recipes` | Retrieve all recipes |
| GET | `/api/recipes/get-recipe/:id` | Retrieve a specific recipe |
| POST | `/api/recipes/create-recipe` | Create a new recipe |
| PATCH | `/api/recipes/update-recipe/:id` | Update an existing recipe |
| DELETE | `/api/recipes/delete-recipe/:id` | Delete a recipe |
| POST | `/api/generate-description` | Generate a recipe description using Gemini AI |

---

## ⚙️ Installation & Setup

Follow these steps to run Recify locally.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Ayesha-Saddique9/Recify
```

### 2️⃣ Navigate to the Project Directory

```bash
cd Recify
```

### 3️⃣ Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

Install backend dependencies:

```bash
npm install
```

### 4️⃣ Configure Environment Variables

Create a `.env` file inside the Backend directory and add your environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
GEN_API_KEY=your_gemini_api_key
```

🔒 Never upload your actual `.env` file or API keys to GitHub.

### 5️⃣ Start the Backend Server

```bash
npm run dev
```

Use the development script configured in your Backend `package.json`. If it differs, use the appropriate command.

### 6️⃣ Frontend Setup

Open a new terminal and navigate to the project directory:

```bash
cd Recify
```

Navigate to the frontend directory:

```bash
cd Frontend
```

Install frontend dependencies:

```bash
npm install
```

### 7️⃣ Start the Frontend Application

```bash
npm run dev
```

🌐 Open the local URL displayed in your terminal to access Recify in your browser.


---

## 📁 Project Structure

```text
Recify/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── .env
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── screenshots/
│   ├── home.png
│   ├── recipes.png
│   ├── recipe-details.png
│   └── ai-recipe-des-generator.png
│
├── .gitignore
└── README.md
```

---

## 🤖 AI Integration

Recify integrates the **Google Gemini AI API** to simplify recipe creation.

Users can provide recipe information and generate engaging descriptions with the help of AI.

The AI integration works through the backend, keeping the API key secure and preventing direct exposure in the frontend.

---

## 🔐 Security

- JWT-based authentication.
- Protected routes for authorized actions.
- Environment variables for sensitive credentials.
- API keys are kept on the backend.
- Cloudinary credentials are configured through environment variables.

---

## 🚀 Future Improvements

- ⭐ Add recipe ratings and reviews.
- ❤️ Add favorite recipes functionality.
- 🎯 Introduce personalized recipe recommendations.
- 🔎 Improve recipe discovery with advanced filters.

---

## 👩‍💻 Author

**Ayesha Saddique**

💻 MERN Stack Developer

- 🐙 GitHub: https://github.com/Ayesha-Saddique9
- 💼 LinkedIn: www.linkedin.com/in/ayesha-saddique9

---

## ⭐ Support

If you like this project, consider giving the repository a ⭐ on GitHub!

**Made with ❤️ and a passion for cooking!**
