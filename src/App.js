import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import BibleVerse from './BibleVerse';
import AboutUs from './AboutUs';
import ServiceTimings from './ServiceTimings';
import Facts from './Facts';
import Events from './Events';
import Footer from './Footer';
import About from './About';
import Prayers from './Prayers';
import Media from './Media';
import Contact from './Contact';
import Domains from './Domains';
import Animation from './Animation';
import Liturgy from './Liturgy';
import Outreach from './Outreach';
import AudioVisual from './AudioVisual';
import Logistics from './Logistics';
import MediaDoc from './MediaDoc';

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <BibleVerse />
      <AboutUs />
      <ServiceTimings />
      <Facts />
      <Events />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/prayers" element={<Prayers />} />
        <Route path="/media" element={<Media />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/domains" element={<Domains />} />
        <Route path="/animation" element={<Animation />} />
        <Route path="/liturgy" element={<Liturgy />} />
        <Route path="/outreach" element={<Outreach />} />
        <Route path="/audiovisual" element={<AudioVisual />} />
        <Route path="/logistics" element={<Logistics />} />
        <Route path="/mediadoc" element={<MediaDoc />} />
      </Routes>
    </Router>
  );
}

export default App;