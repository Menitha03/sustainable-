import React from "react";

const LessonCard = ({ title, content }) => {
  return (
    <div className="lesson-card">
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
};

export default LessonCard;
