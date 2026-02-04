import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import DataScience from './components/DataScience';
import Fullstack from './components/Fullstack';
import DevOps from './components/DevOps';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navigation />
      <main className="main-content">
        <Hero />
        <DataScience />
        <Fullstack />
        <DevOps />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
