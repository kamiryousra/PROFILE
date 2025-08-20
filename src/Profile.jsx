import React, { useEffect, useState } from "react";

export default function Profile() {
  // 🔹 State: whether profile is shown or not
  const [showed, setIsShown] = useState(false);
  // 🔹 State: counts how many seconds profile has been visible
  const [time, setTime] = useState(0);

  // 🔹 Lifecycle effect: runs when "showed" changes
  useEffect(() => {
    let interval;

    if (showed) {
      // If profile is shown → reset counter to 0
      setTime(0);

      // Start interval → increase time by 1 every second
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    // Cleanup function → stops interval when profile hides/unmounts
    return () => clearInterval(interval);
  }, [showed]);

  // 🔹 Profile data
  const Person = {
    fullName: "Tyler, The Creator",
    bio: "Tyler, The Creator is an American rapper, singer, songwriter, and producer known for his creativity, unique style, and founding the group Odd Future.",
    imgSrc:
      "https://i.pinimg.com/736x/65/13/b9/6513b9326e2c1ffe2a795d1abb43188d.jpg",
    profession: "Rapper & Producer",
  };

  return (
    // 🔹 Fullscreen flexbox to center content
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      {/* Toggle button */}
      <button
        onClick={() => setIsShown(!showed)}
        className="mb-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition"
      >
        {showed ? "Hide Profile" : "Show Profile"}
      </button>

      {/* Profile section → appears only if "showed" is true */}
      {showed && (
        <div className="flex">
          <div className="bg-white shadow-lg rounded-2xl p-6 max-w-md text-center">
            <h1 className="text-2xl font-bold mb-3 text-gray-800">
              THE ARTIST PROFILE
            </h1>
            <h2 className="text-xl font-semibold text-gray-700">
              {Person.fullName}
            </h2>
            <p className="text-gray-500 italic">{Person.profession}</p>
            <p className="mt-3 text-gray-600 leading-relaxed">{Person.bio}</p>
            <div>
              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-md"
              />
              {/* Timer */}
              <p className="mt-5 text-red-600 font-semibold text-lg">
                You’ve been stalking this profile for {time} seconds 👀
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
