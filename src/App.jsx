import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Navigation links data
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-gray-950' : 'bg-gray-50'}`}>
      <Navbar
        toggleDarkMode={toggleDarkMode}
        darkMode={darkMode}
        navLinks={navLinks}
      />
      <Hero darkMode={darkMode} />
      <Features darkMode={darkMode} />
      <Pricing darkMode={darkMode} />
      <Footer darkMode={darkMode} navLinks={navLinks} />
    </div>
  );
}

export default App;
