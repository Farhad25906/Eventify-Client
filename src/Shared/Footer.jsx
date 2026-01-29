import { FaFacebookF, FaTwitter, FaInstagram, FaCalendarAlt, FaEnvelope, FaMapMarkerAlt, FaTicketAlt } from 'react-icons/fa';
import { useTheme } from '../Providers/ThemeProvider';

const Footer = () => {
  const { theme } = useTheme();

  return (
    <footer className="bg-white text-black py-16 relative overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-4xl font-bold font-serif tracking-tight text-[#2463ea]">Eventify</h2>
            <p className="text-sm mt-2 text-gray-500 font-light uppercase tracking-widest">Crafting Unforgettable Moments</p>
          </div>
          <div className="flex space-x-6">
            {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, index) => (
              <a key={index} href="#" className="bg-[#2463ea] text-white hover:bg-[#1a4fc7] p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg" aria-label={`Social Media ${index + 1}`}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="text-center group">
            <div className="w-16 h-16 bg-white border border-[#2463ea]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-300 shadow-sm">
              <FaCalendarAlt size={32} className="text-[#2463ea]" />
            </div>
            <h3 className="font-bold text-lg mb-3">Plan Your Event</h3>
            <p className="text-sm text-gray-600">Let's create something spectacular together</p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-white border border-[#2463ea]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-300 shadow-sm">
              <FaMapMarkerAlt size={32} className="text-[#2463ea]" />
            </div>
            <h3 className="font-bold text-lg mb-3">Find Us</h3>
            <p className="text-sm text-gray-600">123 Event Avenue, Party City, 90210</p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-white border border-[#2463ea]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-300 shadow-sm">
              <FaTicketAlt size={32} className="text-[#2463ea]" />
            </div>
            <h3 className="font-bold text-lg mb-3">Get Tickets</h3>
            <p className="text-sm text-gray-600">Secure your spot at our next big event</p>
          </div>
        </div>

        <div className="text-center">
          <a href="mailto:info@eventify.com" className="bg-[#2463ea] text-white hover:bg-[#1a4fc7] inline-flex items-center px-8 py-3 rounded-full transition-all duration-300 font-semibold shadow-xl">
            <FaEnvelope className="mr-3" />
            <span>info@eventify.com</span>
          </a>
        </div>

        <div className="mt-12 pt-8 text-center border-t border-gray-100 text-gray-400">
          <p className="text-sm tracking-widest">&copy; {new Date().getFullYear()} EVENTIFY. ALL RIGHTS RESERVED.</p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 border-4 border-[#2463ea] rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 border-4 border-[#2463ea] rotate-45"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[#2463ea] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/3 w-24 h-24 border-4 border-[#2463ea] transform rotate-12"></div>
      </div>
    </footer>
  );
};

export default Footer;