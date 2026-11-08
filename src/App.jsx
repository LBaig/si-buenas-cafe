import DemoBanner from './components/DemoBanner.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Favorites from './components/Favorites.jsx';
import Menu from './components/Menu.jsx';
import Story from './components/Story.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#menu">
        Skip to menu
      </a>
      <DemoBanner />
      <Navbar />
      <main>
        <Hero />
        <Favorites />
        <Menu />
        <Story />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
