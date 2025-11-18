import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import InfoSection from '../components/InfoSection';
import Footer from '../components/Footer';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <Services />
      <InfoSection />
      <Footer />
    </div>
  );
};

export default Dashboard;