import React, { useState } from 'react';
import EventItems from "../../Components/HomeComponents/EventItems";
import Faq from "../../Components/HomeComponents/Faq";
import Testimonial from "../../Components/HomeComponents/Testimonial";
import Banner from "../../Components/HomeComponents/Banner";
import CallToAction from "../../Components/HomeComponents/CallToAction";
import OurEvents from "../../Components/HomeComponents/OurEvents";
import { Button, Modal, TextField, List, ListItem, ListItemText, Paper, IconButton } from '@mui/material';
import { ChatBubble as ChatBubbleIcon } from '@mui/icons-material';
import { useTheme } from '../../Providers/ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X } from 'lucide-react';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userMessages, setUserMessages] = useState([]);
  const [aiMessages, setAiMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleNewMessage = (event) => {
    setNewMessage(event.target.value);
  };

  const sendMessage = () => {
    if (newMessage.trim() !== '') {
      setUserMessages([...userMessages, newMessage]);
      const aiResponse = "Hello! I'm the AI assistant. I can help you with any questions you have.";
      setAiMessages([...aiMessages, aiResponse]);
      setNewMessage('');
    }
  };

  const { theme } = useTheme();

  return (
    <div className={`${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'} transition-colors duration-300`}>
      <Banner />
      <OurEvents />
      <EventItems />
      <CallToAction />
      <Testimonial />
      <Faq />

      <div style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 100 }}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleModal}
          className={`p-4 rounded-full shadow-2xl ${theme === 'dark' ? 'bg-primary-dark text-white' : 'bg-[#3a86ff] text-white'} transition-all duration-300`}
        >
          {isModalOpen ? <X size={28} /> : <ChatBubbleIcon sx={{ fontSize: 28 }} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <Modal
            open={isModalOpen}
            onClose={toggleModal}
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            closeAfterTransition
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 100, x: '-50%' }}
              animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
              exit={{ opacity: 0, scale: 0.8, y: 100, x: '-50%' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '90%',
                maxWidth: 380,
                maxHeight: '85vh',
              }}
            >
              <Paper
                elevation={24}
                sx={{
                  maxHeight: '85vh',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 4,
                  overflow: 'hidden',
                  backgroundColor: theme === 'dark' ? '#1E293B' : 'white',
                  color: theme === 'dark' ? '#F8FAFC' : '#1E293B',
                  border: theme === 'dark' ? '1px solid #334155' : 'none'
                }}
              >
                <div className={`p-4 ${theme === 'dark' ? 'bg-slate-800' : 'bg-primary-DEFAULT'} text-white flex justify-between items-center flex-shrink-0`}>
                  <div>
                    <h2 className="text-lg font-bold">Eventify Assistant</h2>
                    <p className="text-xs opacity-75">Online | Responsive</p>
                  </div>
                  <IconButton onClick={toggleModal} sx={{ color: 'white' }}>
                    <X size={20} />
                  </IconButton>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-transparent" style={{ minHeight: 0 }}>
                  {userMessages.length === 0 && (
                    <div className="text-center py-8">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${theme === 'dark' ? 'bg-slate-700' : 'bg-blue-50'}`}>
                        <ChatBubbleIcon sx={{ fontSize: 28, color: '#3A86FF' }} />
                      </div>
                      <p className="font-medium text-sm">How can we help you today?</p>
                      <p className="text-xs opacity-60 mt-1">Ask about bookings, venues, or pricing.</p>
                    </div>
                  )}
                  {userMessages.map((msg, idx) => (
                    <div key={`msg-${idx}`} className="space-y-3">
                      <div className="flex justify-end">
                        <div className="bg-primary-DEFAULT text-white px-3 py-2 rounded-2xl rounded-tr-none max-w-[80%] shadow-md text-sm">
                          {msg}
                        </div>
                      </div>
                      {aiMessages[idx] && (
                        <div className="flex justify-start">
                          <div className={`${theme === 'dark' ? 'bg-slate-700 text-gray-200' : 'bg-gray-100 text-slate-800'} px-3 py-2 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm text-sm`}>
                            {aiMessages[idx]}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={`p-3 border-t ${theme === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-gray-100 bg-gray-50'} flex-shrink-0`}>
                  <div className="flex items-center gap-2">
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={handleNewMessage}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          backgroundColor: theme === 'dark' ? '#0F172A' : 'white',
                          color: theme === 'dark' ? 'white' : 'black',
                          fontSize: '0.875rem',
                          '& fieldset': { border: 'none' },
                        }
                      }}
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={sendMessage}
                      className="p-2.5 bg-primary-DEFAULT text-white rounded-full shadow-lg flex-shrink-0"
                    >
                      <Send size={18} />
                    </motion.button>
                  </div>
                </div>
              </Paper>
            </motion.div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;