import React, { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, ThumbsUp, Wine, History, Eye } from "lucide-react";

export default function DoOrDrink() {
const doArray = [
  "Do 10 pushups",
  "Sing a song loudly",
  "Dance without music for 30 seconds",
  "Imitate another player",
  "Tell a funny joke",
  "Post a silly selfie on social media",
  "Speak in an accent until your next turn",
  "Compliment everyone in the room",
  "Do your best animal impression",
  "Act like a robot for 1 minute",
  "Recite a tongue twister three times fast",
  "Hold an ice cube until it melts without flinching",
  "Do 15 jumping jacks",
  "Pretend to be a news anchor reporting a funny story",
  "Balance a spoon on your nose for 10 seconds",
  "Make up a short rap about the person to your left",
  "Wear socks on your hands for the next two rounds",
  "Try to juggle three items from the room",
  "Do your best superhero pose and hold it for 30 seconds",
  "Call a friend and sing 'Happy Birthday' to them, even if it’s not their birthday",
  "Eat a spoonful of a condiment chosen by the group",
  "Pretend to be a waiter and take everyone’s 'order'",
  "Do an impression of your favorite celebrity",
  "Walk like a crab across the room",
  "Make a paper airplane and try to fly it across the room",
  "Speak in rhyme for the next three minutes",
  "Do 10 squats while singing the alphabet",
  "Create a mini skit with the person to your right",
  "Hold a plank for 20 seconds",
  "Draw a quick doodle of the group and show it off",
  "Pretend to be a cat until your next turn",
  "Tell a dramatic story about a random object in the room",
  "Do a 30-second freestyle dance to a song chosen by the group",
  "Wear a funny hat or accessory for the next three rounds",
  "Try to whistle a tune with crackers in your mouth",
  "Act out a scene from a movie without speaking",
  "Do your best impression of a baby",
  "Spin around 10 times and try to walk in a straight line",
  "Make up a handshake with the person across from you",
  "Pretend to be a tour guide for the room you’re in",
  "Sing the chorus of a song in a funny voice",
  "Do 5 burpees",
  "Create a short poem about the game",
  "Imitate a famous dance move (like the Moonwalk or Floss)",
  "Try to make the person next to you laugh without speaking",
  "Pretend to be a chef and describe a dish you’re 'cooking'",
  "Do a dramatic slow-motion run across the room",
  "Wear your shirt inside out for the next two rounds",
  "Make a funny face and hold it for 15 seconds",
  "Pretend to be a motivational speaker for 30 seconds",
  "Do your best impression of a cartoon character",
  "Hop on one foot while saying the alphabet backward",
  "Pretend to be a pirate until your next turn",
  "Make a tower out of items in the room",
  "Sing a nursery rhyme with a rockstar attitude",
  "Do a 20-second air guitar performance",
  "Pretend to be a dog chasing its tail",
  "Tell a story using only sound effects",
  "Do 10 high knees while counting backward from 20",
  "Imitate a famous athlete’s victory celebration",
  "Pretend to host a game show for the group",
  "Do a dramatic reading of a random text message on your phone",
  "Try to name 10 animals in 10 seconds",
  "Act like you’re underwater for 30 seconds",
  "Do a 15-second impression of a teacher",
  "Make a funny commercial for a random item nearby",
  "Pretend to be a ninja sneaking across the room",
  "Do 5 cartwheels or somersaults (if space allows)",
  "Sing a duet with the person next to you",
  "Pretend to be a flight attendant giving safety instructions",
  "Do a 20-second shadowboxing routine",
  "Recreate a famous painting with your body pose",
  "Pretend to be a time traveler from the future",
  "Do a 30-second workout routine like a fitness coach",
  "Make up a jingle for a made-up product",
  "Pretend to be a stand-up comedian for 30 seconds",
  "Do a dramatic death scene like in a movie",
  "Try to balance on one leg for 20 seconds",
  "Pretend to be a talk show host interviewing someone in the group",
  "Do a 15-second mime performance",
  "Sing a song while holding your nose",
  "Pretend to be a puppy meeting new people",
  "Do a quick magic trick (real or fake)",
  "Act like you’re in a silent movie for 30 seconds",
  "Make up a cheer for the group",
  "Pretend to be a scientist explaining a crazy invention",
  "Do a 20-second robot dance",
  "Try to say a sentence backward",
  "Pretend to be a weather reporter forecasting a storm",
  "Do a 15-second impression of a game show contestant",
  "Make a funny face in a mirror and describe it",
  "Pretend to be a superhero saving the group",
  "Do a 30-second interpretive dance about your day",
  "Recite a famous quote in a funny voice",
  "Pretend to be a salesperson selling something useless",
  "Do a quick impression of a parent scolding a child",
  "Try to pat your head and rub your stomach at the same time for 15 seconds",
  "Act like you’re auditioning for a talent show"
];


  const drinkArray = [
    "Take 1 sip",
    "Take 2 sips",
    "Take a shot",
    "Drink half of your glass",
    "Finish your drink",
    "Swap drinks with another player",
    "Let another player choose your drink size",
    "Everyone drinks except you",
    "Take 3 sips",
    "Drink twice and spin around",
  ];

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const getRandom = (kind) => {
    if (kind === "do") {
      const selected = doArray[Math.floor(Math.random() * doArray.length)];
      setResult({ type: "Do", text: selected });
      setHistory([{ type: "Do", text: selected }, ...history]);
    } else if (kind === "drink") {
      const selected =
        drinkArray[Math.floor(Math.random() * drinkArray.length)];
      setResult({ type: "Drink", text: selected });
      setHistory([{ type: "Drink", text: selected }, ...history]);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-fuchsia-900 via-purple-800 to-indigo-900 text-white flex flex-col items-center p-6 pt-12">
      {/* Title */}
      <motion.h1
        className="text-3xl sm:text-5xl font-extrabold mb-8 text-center drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] flex items-center gap-3 justify-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Do or Drink - Drinking Game for Adults
      </motion.h1>

      {/* Buttons always at top */}
      <div className="flex flex-wrap justify-center gap-5 mb-8">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => getRandom("do")}
          className="px-8 py-4 rounded-2xl text-lg font-bold shadow-[0_0_15px_rgba(99,102,241,0.7)] bg-indigo-600 hover:bg-indigo-500 transition flex items-center gap-2"
        >
          <ThumbsUp size={22} /> Do
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => getRandom("drink")}
          className="px-8 py-4 rounded-2xl text-lg font-bold shadow-[0_0_15px_rgba(168,85,247,0.7)] bg-purple-600 hover:bg-purple-500 transition flex items-center gap-2"
        >
          <Wine size={22} /> Drink
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => window.location.reload()}
          className="px-8 py-4 rounded-2xl text-lg font-bold shadow-[0_0_15px_rgba(255,255,255,0.5)] bg-gray-700 hover:bg-gray-600 transition flex items-center gap-2"
        >
          <RefreshCw size={22} /> Reset
        </motion.button>
      </div>

      {/* Result (always below buttons) */}
      {result && (
        <motion.div
          className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-center shadow-[0_0_20px_rgba(255,255,255,0.3)] mb-8"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl font-extrabold mb-3">{result.type}</h2>
          <p className="text-lg">{result.text}</p>
        </motion.div>
      )}

      {/* History at bottom */}
      <motion.div
  className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 max-h-72 overflow-y-auto custom-scrollbar"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
    <History size={20} /> Recent Turns
  </h2>
  {history.length > 0 ? (
    <ul className="space-y-2">
      {history.map((h, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className={`px-4 py-2 rounded-xl text-sm sm:text-base ${
            h.type === "Do"
              ? "bg-indigo-500/40 border border-indigo-300/30"
              : "bg-purple-500/40 border border-purple-300/30"
          }`}
        >
          <span className="font-semibold">{h.type}:</span> {h.text}
        </motion.li>
      ))}
    </ul>
  ) : (
    <p className="text-white/50 italic text-center flex items-center gap-2 justify-center">
      <Eye size={18} /> No history yet. Try a turn!
    </p>
  )}
</motion.div>

    </div>
  );
}
