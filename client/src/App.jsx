import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import other components for routes
import Login from './components/Login';
import Register from './components/Register';
import GetRecipesByAuthor from './components/GetRecipesByAuthor';
import Favorites from './components/Favorites';
import AddRecipe from './components/AddRecipe';
import CommunityRecipesFromAllUsers from './components/CommunityRecipesFromAllUsers';
import RecipeOfTheDay from './components/RecipeOfTheDay';
import CommunityLanding from './components/CommunityLanding';
import FullRecipeView from './components/FullRecipeView';
import EditRecipe from './components/EditRecipe';
import Logout from './components/Logout';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import TermsAndPrivacy from './components/TermsAndPrivacy';

// Import global CSS
import './styles/App.css';

function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Navbar /> {/* Navbar is at the top */}
        {/* Main content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/my-recipes"
              element={
                <ProtectedRoute>
                  <GetRecipesByAuthor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-recipe"
              element={
                <ProtectedRoute>
                  <AddRecipe />
                </ProtectedRoute>
              }
            />
            <Route path="/home" element={<CommunityLanding />} />
            <Route
              path="/community-recipes"
              element={<CommunityRecipesFromAllUsers />}
            />
            <Route path="/recipe-of-the-day" element={<RecipeOfTheDay />} />
            <Route path="/view-recipe/:id" element={<FullRecipeView />} />
            <Route
              path="/edit-recipe/:id"
              element={
                <ProtectedRoute>
                  <EditRecipe />
                </ProtectedRoute>
              }
            />
            <Route path="/logout" element={<Logout />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/terms-privacy" element={<TermsAndPrivacy />} />
          </Routes>
        </div>
        <Footer /> {/* Footer is at the bottom */}
      </BrowserRouter>
    </div>
  );
}

export default App;
