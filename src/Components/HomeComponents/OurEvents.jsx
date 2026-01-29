import concert from '../../assets/HomeImages/concerts.png'
import birthday from '../../assets/HomeImages/birthday.png'
import conference from '../../assets/HomeImages/conference.png';
import wedding from '../../assets/HomeImages/wedding.png'
import festival from '../../assets/HomeImages/festivals.png'
import newYear from '../../assets//HomeImages/new-year.png'
import TitleAndSubheading from '../../Shared/TitleAndSubheading';
import { motion } from 'framer-motion';
import { useTheme } from '../../Providers/ThemeProvider';

const OurEvents = () => {
    const { theme } = useTheme();

    const events = [
        { name: 'Concert', img: concert },
        { name: 'Birthday', img: birthday },
        { name: 'Festival', img: festival },
        { name: 'Wedding', img: wedding },
        { name: 'New Year Party', img: newYear },
        { name: 'Conference', img: conference },
    ];

    return (
        <div className={`container mx-auto px-4 py-20 ${theme === 'dark' ? 'bg-slate-900' : 'bg-white'}`}>
            <TitleAndSubheading title="Our Featured Events" subheading="What We Do" />
            <div className='grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {events.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className={`rounded-2xl overflow-hidden shadow-xl ${theme === 'dark' ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-100'} transition-all duration-300`}
                    >
                        <div className="relative overflow-hidden group">
                            <img 
                                src={event.img} 
                                alt={event.name} 
                                className="object-cover object-center w-full h-72 transition-transform duration-500 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <p className="text-white text-sm font-medium">Capture beautiful moments with us</p>
                            </div>
                        </div>
                        <div className={`p-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-[#3A86FF]'}`}>
                            <h2 className={`text-2xl font-bold text-center tracking-wide ${theme === 'dark' ? 'text-primary-DEFAULT' : 'text-white'}`}>
                                {event.name}
                            </h2>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default OurEvents;