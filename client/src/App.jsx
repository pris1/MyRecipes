import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';

import AllMyRecipesHome from './components/AllMyRecipesHome';
import Favorites from './components/Favorites';
import AddRecipe from './components/AddRecipe';

import CommunityRecipesFromAllUsers from './components/CommunityRecipesFromAllUsers';

import Logout from './components/Logout';

import FullRecipeView from './components/FullRecipeView';
import EditRecipe from './components/EditRecipe';

import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import TermsAndPrivacy from './components/TermsAndPrivacy';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* adding the path to and it will direct me to Register etc */}
          {/* defining route for / */}
          <Route path="/" element={<Navigate to="/home" />} />

          {/* routes on navbar */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/home" element={<AllMyRecipesHome />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/add-recipe" element={<AddRecipe />} />

          <Route path="/community" element={<CommunityRecipesFromAllUsers />} />

          <Route path="/logout" element={<Logout />} />

          {/* routes for view and edit recipe */}
          <Route path="/view-recipe/:id" element={<FullRecipeView />} />
          <Route path="/edit-recipe/:id" element={<EditRecipe />} />

          {/* Footer-related routes */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/terms-privacy" element={<TermsAndPrivacy />} />
        </Routes>
        <Footer /> {/* Now inside the BrowserRouter */}
      </BrowserRouter>
    </div>
  );
}

export default App;
