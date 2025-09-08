import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { FaBeer, FaQuestion } from "react-icons/fa";
import { Helmet } from "react-helmet-async";
import truth from "./All-Truths/truths";

const drinkAnimations = ["🍺", "🥃", "🍷", "🍹", "🍸", "🥂"];

const modes = [
  { id: "normal", title: "Normal", desc: "Family-friendly fun" },
  { id: "party", title: "Party", desc: "Spicy and daring" },
  { id: "funny", title: "Funny", desc: "Laugh-out-loud awkwardness" },
  { id: "spicy", title: "Spicy", desc: "Bold, flirty, and fiery" },
  { id: "dare", title: "Dare", desc: "Dare to do it or drink" },
  { id: "18+", title: "18+", desc: "Adults only" },
];

const OfflineDrink = () => {
  const [players, setPlayers] = useState([]);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const [turn, setTurn] = useState(0);
  const [action, setAction] = useState(null);
  const [hide, setHowtoPlayHide] = useState("");
  const [showScare, setShowScare] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [mode, setMode] = useState(null);
  const [shuffledTruths, setShuffledTruths] = useState([]);
  const [truthIndex, setTruthIndex] = useState(0);
  const [completedTurns, setCompletedTurns] = useState(0);
  const [gameOver, setGameOver] = useState(false);


  useEffect(() => {
    setHowtoPlayHide("")
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

  const shuffleArray = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const addPlayer = () => {
    if (input.trim()) {
      setPlayers([...players, input.trim()]);
      setInput("");
    }
  };

  const startGame = () => {
    if (players.length >= 1 && mode) {
      setShuffledTruths(shuffleArray(truth[mode]));
      setStarted(true);
      setTurn(0);
      setCompletedTurns(0);
      setGameOver(false);
      setHowtoPlayHide("hidden");
      scrollToTop();
    }
  };

  const nextTurn = () => {
    setAction(null);
    const next = (turn + 1) % players.length;
    setTurn(next);
    setCompletedTurns((prev) => prev + 1);
    setGameOver(false);

    if (completedTurns + 1 >= players.length) {
      setGameOver(true);
    }
  };

  const scareThenShow = (callback) => {
    setShowScare(true);
    setConfettiKey((prev) => prev + 1);
    setTimeout(() => {
      setShowScare(false);
      callback();
    }, 2500);
  };

  const handleTruth = () => {
    scareThenShow(() => {
      const q = shuffledTruths[truthIndex % shuffledTruths.length];
      setAction({ type: "truth", content: q });
      setTruthIndex((prev) => prev + 1);
    });
  };

  const handleDrink = () => {
    scareThenShow(() => {
      const random =
        drinkAnimations[Math.floor(Math.random() * drinkAnimations.length)];
      setAction({ type: "drink", content: random });
    });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white flex items-center justify-center p-3 sm:p-6">
      <Helmet>
        <title>Truth or Drink - Play Drinking Game Offline</title>
      </Helmet>

      <AnimatePresence>
        {showScare && (
          <>
            <Confetti
              key={confettiKey}
              numberOfPieces={400}
              recycle={false}
              width={windowSize.width}
              height={windowSize.height}
              gravity={0.4}
              colors={["#ff0000", "#990000", "#000000"]}
              run={true}
            />
            <motion.div
              className="absolute inset-0 z-50  bg-opacity-80 flex items-center justify-center text-4xl sm:text-5xl font-extrabold text-red-600"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.3, 1],
                rotate: [0, 5, -5, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2 }}
            >
              Get Ready
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="w-full max-w-sm sm:max-w-lg lg:max-w-2xl bg-black/30 backdrop-blur-xl border border-white/10 p-4 sm:p-6 lg:p-8 rounded-3xl shadow-2xl space-y-4 sm:space-y-6 mx-auto">
        {!started ? (
          <>
            <div className="text-center space-y-3 sm:space-y-4">
              
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-center bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent tracking-tight">
               Play Truth or Drink Offline
              </h1>
              <p className="text-sm sm:text-base text-gray-300 font-medium">Choose Your Gaming Mode</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
              {modes.map((m) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Select ${m.title} Mode`}
                  type="button"
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`relative overflow-hidden flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-300 border-2 ${
                    mode === m.id
                      ? "bg-gradient-to-br from-pink-500/80 to-purple-600/80 text-white border-pink-400/50 shadow-lg shadow-pink-500/25"
                      : "bg-gray-800/50 text-gray-200 border-gray-700/50 hover:bg-gray-700/60 hover:border-gray-600/50"
                  }`}
                >
                  <div className="text-xs sm:text-sm lg:text-base font-bold mb-1">{m.title}</div>
                  <div className="text-xs text-gray-300 text-center leading-tight">{m.desc}</div>
                  {mode === m.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-xl sm:rounded-2xl"></div>
                  )}
                </motion.button>
              ))}
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Player name"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                  className="flex-1 p-3 sm:p-4 rounded-xl bg-gray-800/60 border border-gray-700/50 text-white placeholder-gray-400 focus:outline-none focus:border-pink-400/50 focus:bg-gray-800/80 transition-all text-sm sm:text-base"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Add Player"
                  type="button"
                  onClick={addPlayer}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-bold text-white transition-all shadow-lg text-sm sm:text-base"
                >
                  Add
                </motion.button>
              </div>

              {players.length > 0 && (
                <div className="bg-gray-800/30 rounded-xl p-3 sm:p-4 border border-gray-700/30">
                  <div className="text-xs sm:text-sm font-semibold text-gray-300 mb-2">Players ({players.length})</div>
                  <div className="flex flex-wrap gap-2">
                    {players.map((p, i) => (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={i}
                        className="bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/30 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-white"
                      >
                        {p}
                      </motion.span>
                    ))}
                  </div>
                </div>
              )}

              <motion.button
                whileHover={{ scale: players.length >= 1 && mode ? 1.02 : 1 }}
                whileTap={{ scale: players.length >= 1 && mode ? 0.98 : 1 }}
                aria-label="Start Game"
                type="button"
                onClick={startGame}
                disabled={players.length < 1 || !mode}
                className={`w-full py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 shadow-lg ${
                  players.length >= 1 && mode
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-pink-500/25"
                    : "bg-gray-700/50 text-gray-500 cursor-not-allowed"
                }`}
              >
                 Start Game
              </motion.button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center space-y-3 sm:space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl mb-2"
              >
                <span className="text-2xl sm:text-3xl">👤</span>
              </motion.div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                {players[turn]}'s Turn
              </h2>
              <div className="flex justify-center">
                <div className="bg-gray-800/40 border border-gray-700/30 px-3 py-1 rounded-full text-xs sm:text-sm text-gray-300">
                  Turn {completedTurns + 1} of {players.length}
                </div>
              </div>
            </div>

            {gameOver && <></>}

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <motion.button
                whileHover={{ scale: !showScare ? 1.05 : 1 }}
                whileTap={{ scale: !showScare ? 0.95 : 1 }}
                aria-label="Truth Button"
                type="button"
                onClick={handleTruth}
                className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-blue-700 hover:from-indigo-700 hover:to-blue-800 px-4 sm:px-6 py-4 sm:py-6 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold flex items-center justify-center gap-2 text-white transition-all disabled:opacity-50 shadow-lg border border-indigo-500/30"
                disabled={showScare}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                <FaQuestion className="text-lg sm:text-xl" /> 
                <span>Truth</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: !showScare ? 1.05 : 1 }}
                whileTap={{ scale: !showScare ? 0.95 : 1 }}
                aria-label="Drink Button"
                type="button"
                onClick={handleDrink}
                className="relative overflow-hidden bg-gradient-to-br from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 px-4 sm:px-6 py-4 sm:py-6 rounded-xl sm:rounded-2xl text-base sm:text-lg font-bold flex items-center justify-center gap-2 text-gray-900 transition-all disabled:opacity-50 shadow-lg border border-yellow-400/30"
                disabled={showScare}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                <FaBeer className="text-lg sm:text-xl" /> 
                <span>Drink</span>
              </motion.button>
            </div>

            {action && !showScare && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border border-gray-700/40 p-4 sm:p-6 rounded-xl sm:rounded-2xl text-sm sm:text-base lg:text-lg font-medium text-center text-gray-100 shadow-lg"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-lg sm:text-xl">
                    {action.type === "truth" ? "🗣️" : "🍻"}
                  </span>
                </div>
                {action.type === "truth"
                  ? action.content
                  : `Take a sip! ${action.content}`}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: !showScare ? 1.02 : 1 }}
              whileTap={{ scale: !showScare ? 0.98 : 1 }}
              aria-label="Next Turn"
              type="button"
              onClick={nextTurn}
              className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 px-4 sm:px-6 py-3 sm:py-4 rounded-xl text-white font-bold transition-all disabled:opacity-50 border border-gray-600/50 text-sm sm:text-base"
              disabled={showScare}
            >
              Next Turn
            </motion.button>
          </>
        )}

        <div className={`min-h-screen ${hide} bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white px-4 sm:px-6 md:px-16 pt-16 sm:pt-24`}>
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-8 sm:mb-10 drop-shadow"
          >
            🎮 How to Play
          </motion.h1>

          <div className="grid grid-col-1 md:grid-cols-1 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "1. Choose a Mode",
                description:
                  "Select a game mode: Normal, Party, Spicy, Funny, 18+, or Dare. Pick the vibe that fits your night!",
                color: "from-blue-500 to-purple-600",
              },
              {
                title: "2. Add Players",
                description:
                  "Enter at least one player name and hit the 'Add' button. Everyone ready? Hit 'Start Game'!",
                color: "from-green-400 to-teal-500",
              },
              {
                title: "3. Click Truth or Drink",
                description:
                "Take turns clicking 'Truth' or 'Drink'. Then click 'Next Turn' to pass it to the next player.",
                color: "from-pink-500 to-red-600",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className={`relative overflow-hidden bg-gradient-to-br ${step.color} text-white rounded-2xl sm:rounded-3xl shadow-lg p-4 sm:p-6 hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/10`}
              >
                <div className="absolute top-4 right-4 text-2xl sm:text-3xl opacity-20">{step.icon}</div>
                <h2 className="text-lg sm:text-xl font-extrabold mb-2 sm:mb-3 flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">{step.icon}</span>
                  {step.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed opacity-90">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="pt-12 sm:pt-16" />
        </div>
      </div>
    </div>
  );
};

export default OfflineDrink;