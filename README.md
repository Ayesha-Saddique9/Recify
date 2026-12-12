# Recify – AI-Powered Recipe Sharing Platform

Recify is a full-stack recipe management and sharing application built using the MERN stack. It allows users to discover, create, manage, and share delicious recipes with a community of food lovers.

Recify also integrates Google's Gemini AI to help users generate engaging recipe descriptions, making recipe creation easier and faster.

## ✨ Features

- **User Authentication:** Secure user registration and login with JWT authentication.
- **Recipe Management:** Create, view, update, and delete recipes.
- **Recipe Sharing:** Share your favorite recipes with the community.
- **AI-Powered Description Generation:** Generate recipe descriptions using Google's Gemini AI.
- **Image Uploads:** Upload recipe images using Cloudinary.
- **Recipe Search:** Search for recipes by name.
- **Category Filtering:** Browse recipes by categories such as Breakfast, Lunch, Dinner, Dessert, Snacks, Drinks, and Vegetarian.
- **My Recipes:** Manage your own uploaded recipes.
- **Recipe Details:** View recipe descriptions, ingredients, and cooking instructions.
- **Responsive UI:** Responsive interface for desktop, tablet, and mobile devices.
- **Loading and Error Handling:** Handle API requests with appropriate loading and error states.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3 / Tailwind CSS (use the styling technology actually used in your project)
- Axios (if used for API requests)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary
- Google Gemini AI API

### Tools & Services
- Git & GitHub
- npm
- Cloudinary
- Google AI Studio

## 📸 Screenshots

### Home Page
Explore popular recipes and browse different food categories.

![Recify Home Page](./screenshots/home.png)

### All Recipes
Discover recipes, search for specific dishes, and filter recipes by category.

![All Recipes](./screenshots/recipes.png)

### Recipe Details
View complete recipe information, including ingredients and cooking instructions.

![Recipe Details](./screenshots/recipe-details.png)

### Add New Recipe & AI Description Generator
Create and share recipes, and use AI to generate engaging recipe descriptions.

![AI Recipe Description Generator](./screenshots/ai-recipe-des-generator.png)

## ⚙️ Installation and Setup

Follow these steps to run Recify locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Recify
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the Backend directory and configure your environment variables.

### 4. Configure Environment Variables

Add the required variables to your backend `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
GEN_API_KEY=your_gemini_api_key
```

**Note:** Use the exact environment variable names referenced in your backend code. If your Gemini integration uses `GEMINI_API_KEY` instead of `GEN_API_KEY`, use that name instead. Include any additional variables your application requires.

Never commit your actual `.env` file or API keys to GitHub.

### 5. Start the Backend Server

Run the backend using the development script configured in your Backend `package.json`:

```bash
npm run dev
```

If your backend uses a different script, use the corresponding command from its `package.json`.

### 6. Frontend Setup

Open a new terminal and navigate to the project root:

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

### 7. Start the Frontend Application

```bash
npm run dev
```

Open the local URL displayed in your terminal to access Recify in your browser.

**Note:** Keep both the frontend and backend servers running while using the application. Configure the frontend API base URL according to your backend server address.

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

*The folder structure above is illustrative. Adjust it to match your actual project directories.*

## 🤖 AI Integration

Recify integrates Google's Gemini AI API to simplify recipe creation.

Users can provide recipe information and generate an engaging description with the help of AI.

The AI integration works through the backend, keeping the API key secure and preventing direct exposure in the frontend.

## 🔐 Security

- JWT-based authentication.
- Protected routes for authorized actions.
- Environment variables for sensitive credentials.
- API keys are kept on the backend.
- Cloudinary credentials are configured through environment variables.

## 🚀 Future Improvements

- Add recipe ratings and reviews.
- Add favorite recipes functionality.
- Introduce personalized recipe recommendations.
- Improve recipe discovery with advanced filters.

## 👩‍💻 Author

**Ayesha Saddique**

MERN Stack Developer

- GitHub: YOUR_GITHUB_PROFILE_URL
- LinkedIn: YOUR_LINKEDIN_PROFILE_URL

---

⭐ If you like this project, consider giving the repository a star!
