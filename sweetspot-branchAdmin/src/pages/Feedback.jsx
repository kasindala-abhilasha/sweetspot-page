import React , {useState}from "react";
import { mainAdmins } from "../data/mainAdmin";
const Feedback = () => {
  const loggedInEmail = localStorage.getItem("loggedInEmail");
  const currentAdmin = mainAdmins.find(admin => admin.email === loggedInEmail) || {};
  const cities = [currentAdmin.location || "Hyderabad"];
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  const allFeedbacks = [
    {
      name: "Kiran Rao",
      message: "Loved the chocolate cake! Fast delivery too.",
      location: "Hyderabad",
    },
    {
      name: "Ayesha Malhotra",
      message: "Packaging was beautiful and taste was perfect!",
      location: "Vijayawada",
    },
    {
      name: "Ravi Teja",
      message: "The Black Forest cake was fresh and amazing!",
      location: "Hyderabad",
    },
    {
      name: "Sneha Patil",
      message: "Easy ordering experience and great customer service.",
      location: "Bangalore",
    },
    {
      name: "Ajay Kumar",
      message: "My daughter loved the unicorn cake design!",
      location: "Vijayawada",
    },
    {
      name: "Nikita Sharma",
      message: "Custom message was beautifully done on the cake.",
      location: "Hyderabad",
    },
    {
      name: "Rahul Yadav",
      message: "Delivery was delayed but cake was delicious!",
      location: "Bangalore",
    },
    {
      name: "Megha Jain",
      message: "Frosting was just the right amount, perfect sweetness!",
      location: "Bangalore",
    },
    {
      name: "Deepika Reddy",
      message: "Thank you for handling last-minute order so well.",
      location: "Hyderabad",
    },
  ];

  const filteredFeedbacks =
    allFeedbacks.filter((f) => f.location === selectedCity);
  return (
    <div className="px-6 py-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgba(79,79,79,0.66)]">
          Customer Feedback
        </h1>

        {/* Dropdown */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="border border-[rgba(224,99,99,0.4)] rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[rgba(224,99,99,0.5)]"
        >
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Feedback Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredFeedbacks.length > 0 ? (
          filteredFeedbacks.map((fb, idx) => (
            <div
              key={idx}
              className="bg-white border border-pink-100 rounded-xl p-5 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-[rgba(224,99,99,0.85)]">
                {fb.name} <span className="text-sm text-gray-500">({fb.location})</span>
              </h3>
              <p className="mt-2 text-[rgba(87,84,84,0.7)] italic">{fb.message}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No feedback found for {selectedCity}.</p>
        )}
      </div>
    </div>
  );
};

export default Feedback;
