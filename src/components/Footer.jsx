const Footer = () => {
  return (
    <footer className="bg-gray-100 shadow-inner mt-12">
      <div className="max-w-1440 mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-gray-600">
        {/* Copyright */}
        <p className="text-sm md:text-base mb-2 md:mb-0">
          &copy; {new Date().getFullYear()} TicketApp. All rights reserved.
        </p>

        {/* Optional Links */}
        <div className="flex space-x-4 text-sm md:text-base">
          <a href="#!" className="hover:text-blue-600 transition">Privacy Policy</a>
          <a href="#!" className="hover:text-blue-600 transition">Terms of Service</a>
          <a href="#!" className="hover:text-blue-600 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
