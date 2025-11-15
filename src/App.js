// App.js
import React, { useState, useMemo } from 'react';
import { CourseRow, scoreToPoint } from './CourseRow'; 
import './App.css'; 

const GPACalculator = () => {
    const [courses, setCourses] = useState([
        { id: Date.now(), title: '', creditHour: 3, score: -1 }
    ]);

    const gpa = useMemo(() => {
        let totalPoints = 0;
        let totalHours = 0;

        courses.forEach(course => {
            const creditHour = parseInt(course.creditHour) || 0;
            const score = parseInt(course.score);

            if (creditHour > 0 && score >= 0 && score <= 100) {
                const point = scoreToPoint(score);
                totalPoints += point * creditHour;
                totalHours += creditHour;
            }
        });

        // Return GPA (Total Points / Total Hours), or 0 if no valid hours
        if (totalHours === 0) return 0.00;
        return totalPoints / totalHours;
    }, [courses]); 

    const handleAddCourse = () => {
        setCourses([
            ...courses,
            { id: Date.now(), title: '', creditHour: 3, score: -1 }
        ]);
    };

    const handleRemoveCourse = (idToRemove) => {
        setCourses(courses.filter(course => course.id !== idToRemove));
    };

    const handleChange = (index, event) => {
        const { name, value } = event.target;
        const newCourses = [...courses];
        
        if (name === 'creditHour' || name === 'score') {
            const numValue = parseInt(value);
            if (value === '') {
                newCourses[index][name] = name === 'score' ? -1 : 0;
            } else if (!isNaN(numValue) && numValue >= 0) {
                newCourses[index][name] = (name === 'score' && numValue > 100) ? 100 : numValue;
            }
        } else {
            newCourses[index][name] = value;
        }

        setCourses(newCourses);
    };

    return (
        <div className="gpa-calculator">
            <h1>🎓 Semester GPA Calculator</h1>
            
            <div className="action-buttons">
                <button className="add-button" onClick={handleAddCourse}>
                    ➕ Add Course
                </button>
            </div>

            <div className="table-container">
                <table className="course-table">
                    <thead>
                        <tr>
                            <th>Course Title / Code</th>
                            <th>Credit Hours</th>
                            <th>Score (0-100)</th>
                            <th>Grade Point</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map((course, index) => (
                            <CourseRow 
                                key={course.id}
                                course={course}
                                index={index}
                                handleChange={handleChange}
                                handleRemove={handleRemoveCourse}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="results">
                <h2>Current Estimated GPA</h2>
                <div className="gpa-display">
                    {gpa.toFixed(2)}
                </div>
            </div>
        </div>
    );
};

export default GPACalculator;