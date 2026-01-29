import React from 'react';
import { useTheme } from '../Providers/ThemeProvider';
import { motion } from 'framer-motion';

const TitleAndSubheading = ({ title, subheading, className = "" }) => {
  const { theme } = useTheme();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`text-center my-12 ${className}`}
    >
      <div className="relative">
        <div className="mt-4 flex justify-center items-center space-x-2">
          <div className={`w-8 h-px ${theme === 'dark' ? 'bg-blue-500' : 'bg-blue-300'}`}></div>
          <div className={`w-3 h-3 rounded-full border-2 ${theme === 'dark' ? 'border-primary-DEFAULT' : 'border-blue-600'}`}></div>
          <div className={`w-8 h-px ${theme === 'dark' ? 'bg-blue-500' : 'bg-blue-300'}`}></div>
        </div>
        {subheading && (
          <div className="absolute inset-x-0 top-1/2 flex justify-center">
            <span className={`${theme === 'dark' ? 'bg-slate-900 text-blue-400' : 'bg-white text-blue-500'} px-4 text-sm uppercase tracking-widest font-semibold`}>
              {subheading}
            </span>
          </div>
        )}
      </div>
      <h1 className={`mt-4 text-4xl md:text-6xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-slate-800'} tracking-tight font-serif`}>
        {title}
      </h1>
      <div className="mt-4 flex justify-center">
        <div className="w-20 h-1.5 rounded-full bg-primary-DEFAULT shadow-lg shadow-primary-DEFAULT/20 inline-flex"></div>
      </div>
    </motion.div>
  );
};

export default TitleAndSubheading;