import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PlusCircle,
  RefreshCw,
  Sparkles,
  Wine,
  ScrollText,
  AlertTriangle,
} from "lucide-react";

export default function CustomTruth() {
  const [truths, setTruths] = useState([]);
  const [drinks, setDrinks] = useState([]);
  const [newInput, setNewInput] = useState("");
  const [type, setType] = useState("truth");
  const [result, setResult] = useState(null);

  const addItem = () => {
    if (!newInput.trim()) return;
    if (type === "truth") {
      setTruths([...truths, newInput.trim()]);
    } else {
      setDrinks([...drinks, newInput.trim()]);
    }
    setNewInput("");
  };

  const getRandom = (kind) => {
    if (kind === "truth" && truths.length > 0) {
      setResult({
        type: "Truth",
        text: truths[Math.floor(Math.random() * truths.length)],
      });
    } else if (kind === "drink" && drinks.length > 0) {
      setResult({
        type: "Drink",
        text: drinks[Math.floor(Math.random() * drinks.length)],
      });
    } else {
      setResult({ type: "None", text: "No prompts available yet." });
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white flex flex-col lg:flex-row items-start justify-center p-6 gap-8 pt-12">
      {/* Main Game Section */}
      <div className="flex-1 flex flex-col items-center">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold mb-8 text-center drop-shadow-lg flex items-center gap-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Custom Truth or Drink
        </motion.h1>

        {/* Input Card */}
        <div className="w-full max-w-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl mb-8 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={newInput}
              onChange={(e) => setNewInput(e.target.value)}
              placeholder={`Enter a ${type} prompt...`}
              className="flex-1 bg-white/20 text-white placeholder-white/60 border border-white/30 rounded-xl px-4 py-2 focus:outline-none"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-yellow-300 text-black rounded-xl px-5 py-3 border border-yellow-400 font-semibold text-lg tracking-wide"
            >
              <option value="truth" className="py-3 px-4 text-lg">
                Truth
              </option>
              <option value="drink" className="py-3 px-4 text-lg">
                Drink
              </option>
            </select>

            <button
              onClick={addItem}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl shadow flex items-center justify-center gap-2"
            >
              <PlusCircle size={18} /> Add
            </button>
          </div>
        </div>

        {/* Play Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => getRandom("truth")}
            className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg flex items-center gap-2"
          >
            <Sparkles size={20} /> Truth
          </button>
          <button
            onClick={() => getRandom("drink")}
            className="bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg flex items-center gap-2"
          >
            <Wine size={20} /> Drink
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-gray-700 hover:bg-gray-800 px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg flex items-center gap-2"
          >
            <RefreshCw size={18} /> Reset
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <motion.div
            className="w-full max-w-xl bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-6 text-center shadow-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-3 flex items-center justify-center gap-2">
              {result.type === "None" ? (
                <>
                  <AlertTriangle size={22} /> Oops
                </>
              ) : (
                result.type
              )}
            </h2>
            <p className="text-lg leading-relaxed">{result.text}</p>
          </motion.div>
        )}
      </div>

      {/* History Section */}
      <div className="w-full lg:w-1/3 bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center mb-4 flex items-center justify-center gap-2">
          <ScrollText size={24} /> History
        </h2>
        <div>
          <h3 className="text-xl font-semibold mb-2">Truths</h3>
          {truths.length > 0 ? (
            <ul className="list-disc list-inside space-y-1 text-white/90">
              {truths.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          ) : (
            <p className="text-white/60 italic">No truths added yet.</p>
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Drinks</h3>
          {drinks.length > 0 ? (
            <ul className="list-disc list-inside space-y-1 text-white/90">
              {drinks.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          ) : (
            <p className="text-white/60 italic">No drinks added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
