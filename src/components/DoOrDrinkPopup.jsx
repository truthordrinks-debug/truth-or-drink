import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, PartyPopper, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function DoOrDrinkPopup() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {

    const closed = localStorage.getItem("doOrDrinkPopupClose");
    if (closed) return;

    // Show after 10 seconds
    const timer = setTimeout(() => setShow(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setShow(false);
    localStorage.setItem("doOrDrinkPopupClose", "true");
  };

  const TryNow =()=>{
    setShow(false);
    localStorage.setItem("doOrDrinkPopupClose", "true");
    navigate('/do-or-drink-play-now');
  }


  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: -50, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 text-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center"
          >
            {/* Close button */}
            <button
              onClick={closePopup}
              className="absolute top-3 cursor-pointer right-3 font-bold text-white bg-red-600 p-2 rounded-full shadow-md hover:bg-red-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center gap-6 mb-6">
              <PartyPopper className="w-12 h-12 text-yellow-300 animate-bounce" />
              <Sparkles className="w-12 h-12 text-pink-300 animate-pulse" />
              <PartyPopper className="w-12 h-12 text-yellow-300 animate-bounce delay-200" />
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 drop-shadow-lg">
              New Mode Arrival
            </h2>
            <p className="text-lg md:text-xl font-medium mb-6">
              <span className="text-yellow-300 font-bold">Do or Drink</span> just got even better!
            </p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-8 py-4 rounded-2xl bg-yellow-400 text-black font-bold shadow-xl text-lg md:text-xl w-full sm:w-auto"
              onClick={TryNow}
            >
              Try Now
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
