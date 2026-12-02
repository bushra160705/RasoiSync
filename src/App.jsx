import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PantryProvider } from './context/PantryContext';
import Navbar from './components/Navbar';
import ToastContainer from './components/ToastContainer';
import Home from './pages/Home';
import Workspace from './pages/Workspace';
import Recipes from './pages/Recipes';
import Analytics from './pages/Analytics';

export default function App() {
  return (
    <BrowserRouter>
      <PantryProvider>
        <div className="min-h-screen flex flex-col bg-white text-[#080808]">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/workspace" element={<Workspace />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </div>
          <footer className="border-t border-[#e0e0e0] bg-[#fafafa] py-6 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#080808]/60">
              <span>RasoiSync &mdash; Smart Meal Planner &amp; Pantry Recipe Finder</span>
              <span>Built for zero-waste hostel &amp; weekday cooking</span>
            </div>
          </footer>
          <ToastContainer />
        </div>
      </PantryProvider>
    </BrowserRouter>
  );
}
