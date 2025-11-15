// CourseRow.js
import React from 'react';

// Helper function equivalent to C++'s scoreToPoint
const scoreToPoint = (score) => {
    if (score >= 80) return 5.0; // A
    if (score >= 70) return 4.0; // B
    if (score >= 60) return 3.0; // C
    if (score >= 50) return 2.0; // D
    if (score >= 45) return 1.0; // E
    return 0.0; // F
};

const CourseRow = ({ course, index, handleChange, handleRemove }) => {
    const gradePoint = scoreToPoint(course.score);

    return (
        <tr key={course.id}>
            <td>
                <input
                    type="text"
                    name="title"
                    value={course.title}
                    onChange={(e) => handleChange(index, e)}
                    placeholder={`Course ${index + 1} Title`}
                />
            </td>
            <td>
                <input
                    type="number"
                    name="creditHour"
                    value={course.creditHour === 0 ? '' : course.creditHour}
                    onChange={(e) => handleChange(index, e)}
                    min="1"
                    max="10"
                    placeholder="e.g., 3"
                />
            </td>
            <td>
                <input
                    type="number"
                    name="score"
                    value={course.score === -1 ? '' : course.score}
                    onChange={(e) => handleChange(index, e)}
                    min="0"
                    max="100"
                    placeholder="e.g., 75"
                />
            </td>
            <td className="grade-point">
                {gradePoint.toFixed(1)}
            </td>
            <td>
                <button
                    className="delete-icon"
                    onClick={() => handleRemove(course.id)}
                    title="Remove Course"
                >
                    ❌
                </button>
            </td>
        </tr>
    );
};

export { CourseRow, scoreToPoint };