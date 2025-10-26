import HeroSection from '../components/HeroSection';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Landing = () => {
  return (
    <>
      <NavBar />
      <HeroSection />
      <section className="max-w-[1440px] mx-auto p-6 grid md:grid-cols-3 gap-6 mt-10">
        <div className="card bg-white p-4 rounded shadow">
          <h3 className="font-bold mb-2">Feature One</h3>
          <p className=''>Manage your tickets effortlessly with our intuitive interface.</p>
        </div>
        <div className="card bg-white p-4 rounded shadow">
          <h3 className="font-bold mb-2">Feature Two</h3>
          <p>Track ticket status in real-time and stay updated.</p>
        </div>
        <div className="card bg-white p-4 rounded shadow">
          <h3 className="font-bold mb-2">Feature Three</h3>
          <p>Create, edit, and resolve tickets quickly with full CRUD support.</p>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Landing;
