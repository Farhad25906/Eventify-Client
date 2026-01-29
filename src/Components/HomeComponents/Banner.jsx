import bg from '../../assets/Banner/Banner.jpeg'
import { motion } from 'framer-motion';
import { useTheme } from '../../Providers/ThemeProvider';


const Banner = () => {
    const { theme } = useTheme();

    return (
        <div
            id="home"
            className="w-full h-screen bg-cover bg-center bg-no-repeat flex justify-center items-center -translate-y-[5rem] relative"
            style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url(${bg})`,
            }}
        >
            <div className="text-center text-white px-4">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="font-bold text-lg md:text-2xl tracking-widest"
                >
                    LETS CELEBRATE WITH
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-semibold text-6xl sm:text-8xl py-3 font-serif gradient-text"
                >
                    EVENTIFY
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="font-bold text-lg md:text-xl"
                >
                    and Create Special Moments
                </motion.p>
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="rounded-full uppercase bg-white px-10 py-4 text-xl text-black font-semibold hover:bg-primary-DEFAULT hover:text-white my-10 transition-all duration-300 shadow-lg"
                >
                    READ MORE
                </motion.button>
            </div>
            {/* <motion.div 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute z-40 px-5 lg:px-14 xl:px-44 w-full -bottom-40 sm:-bottom-16 left-1/2 -translate-x-1/2"
            >
                <div className={`lg:flex gap-5 items-center rounded-xl lg:rounded-full shadow-2xl ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} px-5 sm:px-10 lg:px-20 py-8 w-full border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-100'}`}>
                    <div className="lg:w-[40%] text-center lg:text-start">
                        <p className={`text-xl sm:text-2xl font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Total Event Done By </p>
                        <h1 className="text-3xl sm:text-5xl font-bold gradient-text">Eventify</h1>
                    </div>
                    <div className={`lg:w-[60%] flex flex-wrap gap-10 lg:gap-0 justify-center lg:justify-around border-l-0 lg:border-l-2 ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
                        <div className="flex flex-wrap gap-5 justify-center md:gap-10">
                            {[
                                { value: 200, unit: 'Weddings', color: 'text-blue-500' },
                                { value: 95, unit: 'Birthdays', color: 'text-purple-500' },
                                { value: 71, unit: 'Conferences', color: 'text-pink-500' },
                                { value: 25, unit: 'Concerts', color: 'text-amber-500' },
                            ].map((item, index) => (
                                <motion.div 
                                    key={index}
                                    whileHover={{ scale: 1.1 }}
                                    className="text-center"
                                >
                                    <h1 className={`text-4xl sm:text-5xl font-bold ${item.color}`}>{item.value}</h1>
                                    <p className={`font-semibold pt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{item.unit}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div> */}
        </div>
    );
};

export default Banner;