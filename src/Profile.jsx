// src/Profile.jsx
import React, { Component } from "react";

class Profile extends Component {
  constructor() {
    super();
    this.state = {
      showed: false,
      time: 0,
      person: {
        fullName: "Tyler, The Creator",
        bio: "Tyler, The Creator is an American rapper, singer, songwriter, and producer known for his creativity, unique style, and founding the group Odd Future.",
        imgSrc:
          "https://i.pinimg.com/736x/65/13/b9/6513b9326e2c1ffe2a795d1abb43188d.jpg",
        profession: "Rapper & Producer",
      },
    };
  }

  // 🔹 Lifecycle method — runs after the component mounts
  componentDidMount() {
    console.log("Profile component mounted ✅");
  }

  // 🔹 Lifecycle method — runs before the component unmounts
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // 🔹 Toggle show/hide
  toggleShow = () => {
    const { showed } = this.state;

    if (!showed) {
      this.setState({ showed: true, time: 0 });

      // Start the timer when profile is shown
      this.timer = setInterval(() => {
        this.setState((prevState) => ({ time: prevState.time + 1 }));
      }, 1000);
    } else {
      // Stop timer when profile is hidden
      clearInterval(this.timer);
      this.setState({ showed: false });
    }
  };

  render() {
    const { showed, person, time } = this.state;

    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
        <button
          onClick={this.toggleShow}
          className="mb-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition"
        >
          {showed ? "Hide Profile" : "Show Profile"}
        </button>

        {showed && (
          <div className="flex">
            <div className="bg-white shadow-lg rounded-2xl p-6 max-w-md text-center">
              <h1 className="text-2xl font-bold mb-3 text-gray-800">
                THE ARTIST PROFILE
              </h1>
              <h2 className="text-xl font-semibold text-gray-700">
                {person.fullName}
              </h2>
              <p className="text-gray-500 italic">{person.profession}</p>
              <p className="mt-3 text-gray-600 leading-relaxed">{person.bio}</p>
              <div>
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-md"
                />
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
}

export default Profile;
