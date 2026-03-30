import { useState } from "react";

function FeedbackField() {
    const [feedback, setFeedback] = useState("");

    function handleChange(e) {
        setFeedback(e.target.value);
    }

    return (
        <>
            <textarea
                name="feedback"
                placeholder="Enter your feedback..."
                value={feedback}
                onChange={handleChange}
            />
            <br />

            <div>
                <p>{feedback}</p>
            </div>
        </>
    );
}

export default FeedbackField;