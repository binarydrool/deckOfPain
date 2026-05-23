// src/components/ExerciseDisplay.jsx

export default function ExerciseDisplay({ result }) {
  if (!result) {
    return (
      <div className="exercise-display exercise-idle">
        <span>PRESS SPACEBAR TO DRAW</span>
      </div>
    );
  }

  const classMap = {
    normal: 'exercise-normal',
    ace:    'exercise-ace',
    rest:   'exercise-rest',
  };

  return (
    <div className={`exercise-display ${classMap[result.type] || ''}`}>
      <span className="exercise-label">{result.label.toUpperCase()}</span>
    </div>
  );
}
