import { FaLocationArrow } from "react-icons/fa";
import TitleAndSubheading from '../../Shared/TitleAndSubheading';
import { motion } from 'framer-motion';
import { useTheme } from '../../Providers/ThemeProvider';

const eventItems = [
    {
        id: 1,
        name: 'Palki',
        image: 'https://i.ibb.co.com/dtThxc2/palki.png',
        features: ['Traditional design', 'Comfortable seating', 'Skilled carriers']
    },
    {
        id: 2,
        name: 'Band Party',
        image: 'https://i.ibb.co.com/MgxtpV5/band.png',
        features: ['Diverse music genres', 'Professional musicians', 'Custom playlists']
    },
    {
        id: 3,
        name: 'Photography',
        image: 'https://i.ibb.co.com/DfdV9SY/photography.png',
        features: ['High-quality equipment', 'Experienced photographers', 'Custom photo albums']
    },
    {
        id: 4,
        name: 'Led Wall Screen',
        image: 'https://i.ibb.co.com/Xt3mkRT/led.png',
        features: ['High resolution display', 'Customizable content', 'Various sizes available']
    },
    {
        id: 5,
        name: 'Sound System',
        image: 'https://i.ibb.co.com/L0nzs6B/sound.png',
        features: ['Crystal clear audio', 'Professional setup', 'Scalable for any venue']
    },
    {
        id: 6,
        name: 'Lighting System',
        image: 'https://i.ibb.co.com/jkqLwnC/lighting.png',
        features: ['Mood-setting ambiance', 'Programmable effects', 'Energy-efficient LEDs']
    },
    {
        id: 7,
        name: 'Birthday Decoration',
        image: 'https://i.ibb.co.com/ccJqv7g/birthday.png',
        features: ['Themed designs', 'Balloon arrangements', 'Personalized banners']
    },
    {
        id: 8,
        name: 'Ghorar Gari',
        image: 'https://i.ibb.co.com/pW86RVn/ghora.png',
        features: ['Elegant horse-drawn carriage', 'Experienced handler', 'Romantic experience']
    },
];

const EventItem = ({ name, image, features, index }) => {
    const { theme } = useTheme();
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className={`flex flex-col items-center p-6 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'} rounded-2xl shadow-lg border transition-all duration-300`}
        >
            <div className="w-40 h-40 mb-6 overflow-hidden rounded-full border-4 border-primary-DEFAULT/20 p-2">
                <img src={image} alt={name} className="w-full h-full object-cover rounded-full" />
            </div>
            <h3 className={`mb-4 text-xl md:text-2xl ${theme === 'dark' ? 'text-white' : 'text-slate-800'} font-bold text-center`}>{name}</h3>
            <div className={`space-y-3 leading-tight text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} w-full`}>
                {features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                        <FaLocationArrow className="w-3 h-3 mr-3 text-primary-DEFAULT rotate-45" />
                        <p>{feature}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

const EventItems = () => {
    const { theme } = useTheme();
    return (
        <div className={`py-16 px-4 md:px-8 ${theme === 'dark' ? 'bg-slate-900' : 'bg-gray-50'}`}>
            <TitleAndSubheading title="Our Premium Services" subheading="Excellence in Every Detail" />
            <div className="container mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {eventItems.map((item, index) => (
                        <EventItem 
                            key={item.id} 
                            name={item.name} 
                            image={item.image} 
                            features={item.features} 
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EventItems;