import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import PopupNotice from "./PopupNotice";
import { Helmet } from "react-helmet-async";

function DrinkRooms({ setMainUsername }) {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [num1, setNum1] = useState(1);
  const [num2, setNum2] = useState(1);
  const [num3, setNum3] = useState(1);

  // countdown + rotating messages (added)
  const [countdown, setCountdown] = useState(50);
  const messages = [
    "🎮 Warming up the game server...",
    "🔥 Loading rooms, please wait...",
    "👾 Getting things ready for you...",
    "⚡ Almost there, hold tight!",
    "🚀 Starting your adventure...",
  ];
  const [currentMessage, setCurrentMessage] = useState(messages[0]);

  useEffect(() => {
    setMainUsername("");
  }, [setMainUsername]);

  useEffect(() => {
    const fetchRooms = () => {
      fetch("https://truth-or-dare-backend-1kg2.onrender.com/drink/api/public")
        .then((res) => res.json())
        .then((data) => {
          setRooms(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch public rooms:", err);
          setLoading(false);
        });
    };

    fetchRooms();
    const interval = setInterval(fetchRooms, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loading) return;

    const countdownTimer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const messageTimer = setInterval(() => {
      setCurrentMessage((prev) => {
        const nextIndex = (messages.indexOf(prev) + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 5000);

    return () => {
      clearInterval(countdownTimer);
      clearInterval(messageTimer);
    };
  }, [loading]);

useEffect(() => {
  const randomNum = () => Math.floor(Math.random() * (9 - 3 + 1)) + 3;
  setNum1(randomNum());
  setNum2(randomNum());
  setNum3(randomNum());
  const interval = setInterval(() => {
    setNum1(randomNum());
    setNum2(randomNum());
    setNum3(randomNum());
  }, 60000);

  return () => clearInterval(interval);
}, []);



  return (
    <>
      <Helmet>
        <title>Truth or Drink– Play Online With Friends</title>
        <meta
          name="description"
          content="Play Truth or Drink online with friends. Choose a room or create a room and enjoy fun challenges!"
        />
        <meta
          name="keywords"
          content="truth or drink, online party game, online game, drink game , online truth or drink "
        />
        <meta
          property="og:title"
          content="Truth or Drink– Online Play With Friends"
        />
        <meta
          property="og:description"
          content="Play Truth or Drink online with friends. Choose a room or create a room and enjoy fun challenges!"
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <div className="bg-gradient-to-br from-[#1e3a8a] via-[#9333ea] to-[#ec4899] min-h-screen pt-12">
        <h1 className="text-4xl sm:text-3xl md:text-7xl font-extrabold text-white text-center drop-shadow-lg tracking-wide">
          Play Truth or Drink Online
        </h1>

        <div className="flex justify-center items-center mt-12">
          <PopupNotice />
          <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-extrabold text-center mb-8 drop-shadow-lg">
              🔮 Join or Create a Room
            </h2>

            <Link aria-label="Create Your Own Room" to="/create-drink-room">
              <button
                aria-label="Create Your Own Room"
                type="button"
                className="w-full flex items-center justify-center gap-3 bg-white text-indigo-700 font-bold py-3 px-5 rounded-xl shadow hover:bg-indigo-100 transition-all duration-300 mb-8"
              >
                <FaPlusCircle />
                Create Your Own Room
              </button>
            </Link>

            <h2 className="text-2xl font-semibold text-center mb-4 border-b border-white/30 pb-2">
              🌐 Public Rooms
            </h2>

            {loading ? (
              <div className="text-center">
                <p className="animate-pulse text-lg mb-2">{currentMessage}</p>
                <p className="text-sm text-gray-200">
                  ⏳ Estimated wait: {countdown}s
                </p>
              </div>
            ) : rooms.length === 0 ? (
              <div className="text-center text-gray-300">
                No public rooms available
              </div>
            ) : (
              <div className="space-y-4">
                {rooms.map((room) => (
                  <div>
                    <Link
                      aria-label={`Join room ${room.roomName}`}
                      to={`/drooms/${room._id}/dgame`}
                      key={room._id}
                    >
                      <div className="w-full bg-white/20 hover:bg-white/30 cursor-pointer py-3 px-5 rounded-xl transition-all duration-300 border border-white/20 shadow backdrop-blur mt-1">
                        <p className="text-lg font-semibold flex justify-between items-center">
                          {room.roomName}
                          <span className="text-sm bg-white/30 text-white px-3 py-1 rounded-full ml-2">
                            👥{" "}
                            {Array.isArray(room.username)
                              ? room.username.length
                              : 0}{" "}
                            Online
                          </span>
                        </p>
                      </div>
                    </Link>

                   
                  </div>
                ))}
              </div>
            )}
             {/* Fake Rooms */}
                <Link to='/online/686ba9c1f2db5b79190ab222/Dirty Secrets'>
                    <div className="w-full bg-white/20 hover:bg-white/30 cursor-pointer py-3 px-5 rounded-xl transition-all duration-300 border border-white/20 shadow backdrop-blur mt-1">
                      <p className="text-lg font-semibold flex justify-between items-center">
                        Dirty Secrets
                        <span className="text-sm bg-white/30 text-white px-3 py-1 rounded-full ml-2">
                          👥{" "}
                          {num1}{" "}
                          Online
                        </span>
                      </p>
                    </div>
                    </Link>
                    <Link to='/online/686ba9c1f2db5b79190ab222/Pink Drinks Only'>
                    <div className="w-full bg-white/20 hover:bg-white/30 cursor-pointer py-3 px-5 rounded-xl transition-all duration-300 border border-white/20 shadow backdrop-blur mt-1">
                      <p className="text-lg font-semibold flex justify-between items-center">
                        Pink Drinks Only
                        <span className="text-sm bg-white/30 text-white px-3 py-1 rounded-full ml-2">
                          👥{" "}
                          {num2}{" "}
                          Online
                        </span>
                      </p>
                    </div>
                    </Link>
                    <Link to='/online/686ba9c1f2db5b79190ab222/BottomsUp🔞🍹'>
                    <div className="w-full bg-white/20 hover:bg-white/30 cursor-pointer py-3 px-5 rounded-xl transition-all duration-300 border border-white/20 shadow backdrop-blur mt-1">
                      <p className="text-lg font-semibold flex justify-between items-center">
                        Bottoms Up 🔞🍹
                        <span className="text-sm bg-white/30 text-white px-3 py-1 rounded-full ml-2">
                          👥{" "}
                          {num3}{" "}
                          Online
                        </span>
                      </p>
                    </div>
                    </Link>
          </div>
          <button
            aria-label="Go Back"
            type="button"
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 text-white bg-black/40 hover:bg-black/60 px-3 py-1 rounded-lg text-sm font-semibold transition"
          >
            ← Back
          </button>
        </div>
      </div>
    </>
  );
}

export default DrinkRooms;
