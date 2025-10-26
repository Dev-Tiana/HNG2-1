const HeroSection = () => {
  return (
    <section className="hero relative bg-gradient-to-b from-blue-400 to-blue-200 text-white py-20 overflow-hidden">
      
      {/* Hero Content */}
      <div className="max-w-[1440px] mx-auto px-6 relative z-10 text-center md:text-left">
        
        {/* Optional semi-transparent overlay behind text */}
        <div className="inline-block bg-black bg-opacity-0 p-6 rounded-md">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-2xl">
            Ticket Management App
          </h1>
          <p className="text-lg text-[#1E40AF] md:text-2xl mb-6 drop-shadow-lg">
            Track, manage, and resolve your tickets seamlessly.
          </p>
          <div className="flex flex-col md:flex-row justify-center md:justify-start space-y-4 md:space-y-0 md:space-x-4">
            <a
              href="/auth/login"
              className="bg-white text-blue-600 px-6 py-2 rounded shadow hover:shadow-lg transition"
            >
              Login
            </a>
            <a
              href="/auth/signup"
              className="bg-blue-800 text-white px-6 py-2 rounded shadow hover:shadow-lg transition"
            >
              Get Started
            </a>
          </div>
        </div>

      </div>

      {/* Decorative Circles */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-white opacity-30 rounded-full z-0 hidden sm:block"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-20 rounded-full z-0 hidden md:block"></div>

      {/* Wavy SVG */}
      <svg className="absolute bottom-0 left-0 w-full z-0" viewBox="0 0 1440 320">
        <path
          fill="#ffffff"
          fillOpacity="1"
          d="M0,224L48,192C96,160,192,96,288,101.3C384,107,480,181,576,213.3C672,245,768,235,864,213.3C960,192,1056,160,1152,160C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};

export default HeroSection;
