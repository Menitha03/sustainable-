import React, { useState } from "react";
import LessonCard from "../components/LessonCard.jsx";

const UserPage = () => {
  const [lessons] = useState([
    { title: "Renewable Energy", content: "Learn how solar and wind power reduce emissions." },
    { title: "Waste Reduction", content: "Discover recycling and composting practices." },
    { title: "Eco Lifestyle", content: "Adopt simple habits for a greener life." },
  ]);

  return (
    <div className="page">
      <h2>📘 Lessons on Sustainable Living</h2>
      <div className="lesson-list">
        {lessons.map((lesson, index) => (
          <LessonCard key={index} title={lesson.title} content={lesson.content} />
        ))}
      </div>
    </div>
  );
};

export default UserPage;
