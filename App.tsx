import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar    from './components/Navbar/page';
import Footer    from './components/Footer/page';

import Home      from './pages/Home/page';
import Login     from './pages/Login/page';
import Signup    from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import Services  from './pages/Services/page';
import Contact   from './pages/Contact/page';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#121212] text-gray-800 dark:text-gray-100 font-inter">
        <Navbar />
        <Routes>
          <Route path="/"          element={<Home />}      />
          <Route path="/login"     element={<Login />}     />
          <Route path="/signup"    element={<Signup />}    />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/services"  element={<Services />}  />
          <Route path="/contact"   element={<Contact />}   />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
