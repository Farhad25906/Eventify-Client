import cta1 from '../../assets/HomeImages/cta1.png'
import cta2 from '../../assets/HomeImages/cta2.png'
import cta3 from '../../assets/HomeImages/cta3.png'
import Button_Customize from '../../Shared/Button_Customize';
import { motion } from 'framer-motion';
import { useTheme } from '../../Providers/ThemeProvider';
const CallToAction = () => {
    const { theme } = useTheme();
    
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-cta my-20 rounded-3xl p-12 gap-10 flex flex-col lg:flex-row items-center justify-between shadow-2xl overflow-hidden"
        >
            <div className="space-y-6 text-center lg:text-start flex-1">
                <motion.h3 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className={`text-5xl md:text-7xl font-bold font-serif ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                >
                    Planning for something?
                </motion.h3>
                <motion.p 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className={`text-2xl md:text-4xl ${theme === 'dark' ? 'text-gray-300' : 'text-slate-700'}`}
                >
                    Let us complete it for you
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                >
                    <Button_Customize name="Book Now"></Button_Customize>
                </motion.div>
            </div>
            <div className="flex w-full flex-1 flex-col items-center md:flex-row justify-center gap-6 lg:gap-4 xl:gap-8">
                {[cta1, cta2, cta3].map((img, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 50, rotate: -10 }}
                        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ delay: 0.2 * idx, duration: 0.6 }}
                        whileHover={{ scale: 1.1, zIndex: 10 }}
                        className="relative"
                    >
                        <img 
                            className={`h-48 w-48 xl:h-56 xl:w-56 rounded-full border-4 ${theme === 'dark' ? 'border-slate-700' : 'border-white'} shadow-2xl object-cover`}
                            src={img} 
                            alt={`cta-${idx}`} 
                        />
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default CallToAction;