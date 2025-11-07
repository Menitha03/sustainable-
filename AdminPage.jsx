import React, { useState } from "react";
import LessonCard from "../components/LessonCard.jsx";

const AdminPage = () => {
  const [lessons, setLessons] = useState([
    { title: "Renewable Energy", content: "Learn how solar and wind power reduce emissions." },
  ]);

  const [newLesson, setNewLesson] = useState({ title: "", content: "" });

  const addLesson = () => {
    if (newLesson.title && newLesson.content) {
      setLessons([...lessons, newLesson]);
      setNewLesson({ title: "", content: "" });
    }
  };

  return (
    <div className="page">
      <h2>🛠 Admin Panel</h2>
      <input
        type="text"
        placeholder="Lesson Title"
        value={newLesson.title}
        onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
      />
      <textarea
        placeholder="Lesson Description"
        value={newLesson.content}
        onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
      />
      <button onClick={addLesson}>Add Lesson</button>

      <div className="lesson-list">
        {lessons.map((lesson, index) => (
          <LessonCard key={index} title={lesson.title} content={lesson.content} />
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
