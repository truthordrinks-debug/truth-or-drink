import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmojiPicker from "emoji-picker-react";
import { ToastContainer } from "react-toastify";
import { FaShareAlt } from "react-icons/fa";
import fakeUsernames from "../FakeUsernames/fakeUsernames";
import truth from "./All-Truths/truths";
import fakeMessages from '../FakeMessages/fakeMessages';

function FakeFullDrinkOnline() {
  const navigate = useNavigate();
  const { roomId, roomName, username } = useParams();
  const [chatMsg, setChatMsg] = useState("");
  const [chats, setChats] = useState([]);
  const [currentTurn, setCurrentTurn] = useState(0);
  const [currentPrompt, setCurrentPrompt] = useState({ text: "", type: "" });
  const [turning, setTurning] = useState(false);
  const chatContainerRef = useRef(null);
  const [showEmoji, setShowEmoji] = useState(false);

  // pick 5 random fake usernames + add real user
const [players] = useState(() => {
  const shuffled = [...fakeUsernames].sort(() => 0.5 - Math.random());
    const randomCount = Math.floor(Math.random() * 4) + 3; 
  return [username, ...shuffled.slice(0, randomCount)];
});



  // helper: get random truth
  const getRandomTruth = () => {
    const modes = ["normal", "party", "funny", "spicy", "dare", "18+"];
    const randomMode = modes[Math.floor(Math.random() * modes.length)];
    const arr = truth[randomMode] || [];
    const randomText =
      arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : "Say something funny!";
    return { text: randomText, type: randomMode };
  };

  // auto fake turns + chat
  // auto fake turns + chat
// Fisher–Yates shuffle helper
const shuffleArray = (arr) => {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

useEffect(() => {
  const interval = setInterval(() => {
    // only fake users (exclude me)
    const fakeUsers = players.filter((p) => p !== username);

    // shuffle fake users and messages
    const shuffledUsers = shuffleArray(fakeUsers);
    const shuffledMsgs = shuffleArray(fakeMessages);

    // pick 1 random user
    const randomUser = shuffledUsers[0];

    // pick 1 random message
    const msg = shuffledMsgs[0];

    // push only 1 new message
    setChats((prev) => [
      ...prev,
      { username: randomUser, message: msg },
    ]);

    // also update prompt
    setCurrentPrompt(getRandomTruth());
  }, 10000); 

  return () => clearInterval(interval);
}, [players, username]);



useEffect(() => {
  const turnInterval = setInterval(() => {
    setCurrentTurn((prev) => (prev + 1) % players.length);
    setCurrentPrompt(getRandomTruth());
  }, 10000); 

  return () => clearInterval(turnInterval);
}, [players]);

  // scroll auto
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chats]);

  // send my chat
  const sendChat = () => {
    if (!chatMsg.trim()) return;
    setChats((prev) => [...prev, { username, message: chatMsg }]);
    setChatMsg("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendChat();
  };

  const addEmoji = (emojiData) => {
    setChatMsg((prev) => prev + emojiData.emoji);
  };

  const handleShare = () => {
    const fullUrl = `${window.location.origin}/online/${roomId}/${roomName}/${username}`;
    navigator.clipboard.writeText(fullUrl);
    alert("🔗 Link copied to clipboard!");
  };

  const currentUser = players[currentTurn];
  const isMyTurn = username === currentUser;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 max-w-7xl mx-auto bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Game Section */}
      <div className="bg-gradient-to-br from-purple-100 via-white to-pink-100 rounded-3xl shadow-2xl p-6 flex flex-col backdrop-blur-sm border border-purple-200">
        <h1 className="text-4xl font-extrabold text-purple-700 mb-3">
          🎮 Room: {roomName}
        </h1>
        <button
          aria-label="Share Room Link"
          type="button"
          onClick={handleShare}
          className="mt-4 mb-4 cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition duration-300 shadow"
        >
          <FaShareAlt />
          Share Room Link
        </button>

       <p className="text-gray-700 font-medium mb-2">
  👥 Players:
  <div className="flex flex-wrap gap-2 mt-2">
    {players.map((user, i) => (
      <span
        key={i}
        className={`px-2 py-1 rounded-full text-sm font-semibold ${
          user === currentUser
            ? "bg-blue-200 text-blue-900"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        {user}
      </span>
    ))}
  </div>
</p>


        <p className="text-blue-600 font-semibold mb-4">
          🧍 You are: <span className="underline">{username}</span>
        </p>

        <div className="bg-white/60 backdrop-blur-lg p-5 rounded-xl shadow-inner mb-4 text-center">
          <p className="text-xl font-bold text-gray-800 animate-pulse">
            🎯 It's <span className="text-blue-600">{currentUser}</span>'s turn!
          </p>
        </div>

        {isMyTurn && (
          <p className="text-green-600 font-semibold text-center animate-bounce mb-4 text-lg">
            ✅ Your turn! Choose: Truth or Drink
          </p>
        )}

        {currentPrompt.text && (
          <div className="bg-white/90 border-l-4 border-purple-500 shadow-md p-5 rounded-2xl mb-4 text-center transition-all duration-500 animate-fade-in">
            <p className="text-lg font-bold text-purple-700">
              🧠 {currentUser} must do:
            </p>
            <p className="text-black mt-2 font-bold">{currentPrompt.text}</p>
          </div>
        )}

        <div className="flex justify-center gap-6 mt-4">
          <button
            aria-label="Truth Button"
            disabled={!isMyTurn || turning}
            onClick={() => setCurrentPrompt(getRandomTruth())}
            className={`transition px-6 py-3 rounded-full text-white font-semibold text-lg shadow-md hover:scale-105 duration-300 ${
              isMyTurn
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            🤫 Truth
          </button>
          <button
            aria-label="Drink Button"
            disabled={!isMyTurn || turning}
            onClick={() => setCurrentPrompt(getRandomTruth())}
            className={`transition px-6 py-3 rounded-full text-white font-semibold text-lg shadow-md hover:scale-105 duration-300 ${
              isMyTurn
                ? "bg-pink-600 hover:bg-pink-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Drink 🍹
          </button>
        </div>
      </div>

      {/* Chat Section */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 flex flex-col h-[500px] border border-purple-200">
        <h2 className="text-3xl font-bold mb-4 text-purple-700">💬 Live Chat</h2>

        {/* Chat List */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2 scroll-smooth"
        >
          {chats.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl max-w-[75%] ${
                msg.username === username
                  ? "bg-blue-100 self-end ml-auto shadow-sm"
                  : "bg-gray-100 self-start mr-auto shadow-sm"
              }`}
            >
              <p className="text-sm text-gray-500 font-medium mb-1">
                {msg.username === username ? "You" : msg.username}
              </p>
              <p className="text-gray-800 break-words">{msg.message}</p>
            </div>
          ))}
        </div>

        {/* Input + Emoji */}
        <div className="relative">
          {showEmoji && (
            <div className="absolute bottom-16 right-0 z-10">
              <EmojiPicker onEmojiClick={addEmoji} theme="light" />
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          <button
            aria-label="Toggle Emoji Picker"
            type="button"
            onClick={() => setShowEmoji(!showEmoji)}
            className="text-xl hover:scale-110 transition"
            title="Add emoji"
          >
            😀
          </button>
          <input
            value={chatMsg}
            onChange={(e) => setChatMsg(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message and hit Enter..."
            className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
          />
          <button
            aria-label="Send message"
            type="button"
            onClick={sendChat}
            className="bg-purple-600 text-white px-5 py-2 rounded-xl hover:bg-purple-700 transition"
          >
            🚀 Send
          </button>
        </div>
      </div>

      <button
        aria-label="Go Back"
        type="button"
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-white bg-black/40 hover:bg-black/60 px-3 py-1 rounded-lg text-sm font-semibold transition"
      >
        ← Back
      </button>
      <ToastContainer />
    </div>
  );
}

export default FakeFullDrinkOnline;
