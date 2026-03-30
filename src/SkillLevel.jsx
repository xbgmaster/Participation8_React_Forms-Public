import { useState } from "react";

function SkillLevel() {
    const [level, setLevel] = useState("");

    function handleChange(e) {
        setLevel(e.target.value);
    }

    return (
        <>
            <div>Select Skill Level:</div>

            <input
                type="radio"
                name="level"
                value="Beginner"
                onChange={handleChange}
            />
            <label>Beginner</label>

            <input
                type="radio"
                name="level"
                value="Intermediate"
                onChange={handleChange}
            />
            <label>Intermediate</label>

            <input
                type="radio"
                name="level"
                value="Advanced"
                onChange={handleChange}
            />
            <label>Advanced</label>

            <br />

            <div>
                <p>Selected Level: {level}</p>
            </div>
        </>
    );
}

export default SkillLevel;