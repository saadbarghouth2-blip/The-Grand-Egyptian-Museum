import { LanguageProvider } from './context/LanguageContext';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Exhibits from './sections/Exhibits';
import Visit from './sections/Visit';
import Tickets from './sections/Tickets';
import Footer from './sections/Footer';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0d0a08]">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Exhibits />
          <Visit />
          <Tickets />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
