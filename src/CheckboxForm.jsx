import { useState } from "react";

function CheckboxForm() {
    const [form, setForm] = useState({
        subscribe: false,
        terms: false,
    });

    function handleChange(e) {
        const { name, checked } = e.target;

        setForm({
            ...form,
            [name]: checked,
        });
    }

    return (
        <>
            <input
                type="checkbox"
                name="subscribe"
                checked={form.subscribe}
                onChange={handleChange}
            />
            <label>Subscribe to newsletter</label>
            <br />

            <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
            />
            <label>Accept terms</label>
            <br />

            <div>
                <p>Subscribe: {form.subscribe ? "Yes" : "No"}</p>
                <p>Accept Terms: {form.terms ? "Yes" : "No"}</p>
            </div>
        </>
    );
}

export default CheckboxForm;