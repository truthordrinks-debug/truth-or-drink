import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import fakeUsernames from "../FakeUsernames/fakeUsernames";

function FakeRooms() {
  const [username, setUsername] = useState("");
  const [randomUsers, setRandomUsers] = useState([]);
  const { roomName } = useParams(); 
  const [Buttontext, setButtonText] = useState("join room");
  const navigate = useNavigate();

  useEffect(() => {
    // Shuffle and pick 5 fake players
    const shuffled = [...fakeUsernames].sort(() => 0.5 - Math.random());
    setRandomUsers(shuffled.slice(0, 5));
  }, []);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const JoinRoom =()=>{
  setButtonText('joining...');
  setTimeout(() => {
    navigate(`/online/686ba9c1f2db5b79190ab222/${roomName}/${username}`)
  }, 2000);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-xl w-full max-w-md text-white">
        {/* Room Info */}
        <div className="mb-6 text-center bg-white/10 p-4 rounded-xl">
          <h1 className="text-2xl font-bold mb-2">🔗 Room: {roomName}</h1>
          <p className="text-white/80 text-sm">
            Players: {randomUsers.join(", ")}
          </p>
        </div>

        <h2 className="text-xl font-bold mb-4 text-center">
          Enter Your Username
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-2 p-3 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
        />
        <button
          onClick={JoinRoom}
          aria-label="Join Room"
          type="button"
          className="w-full bg-white text-blue-600 cursor-pointer font-bold py-2 rounded-lg hover:bg-blue-100 transition duration-300"
        >
          {Buttontext}
        </button>
      </div>

      <button
        aria-label="Go Back"
        type="button"
        onClick={handleBack}
        className="absolute top-4 left-4 text-white bg-black/40 hover:bg-black/60 px-3 py-1 rounded-lg text-sm font-semibold transition"
      >
        ← Back
      </button>
    </div>
  );
}

export default FakeRooms;
