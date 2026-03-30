import { useState } from "react";

function CountrySelect() {
    const [country, setCountry] = useState("");

    function handleChange(e) {
        setCountry(e.target.value);
    }

    return (
        <>
            <select name="country" value={country} onChange={handleChange}>
                <option value="">Select Country</option>
                <option value="Canada">Canada</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="India">India</option>
            </select>
            <br />

            <div>
                <p>Selected Country: {country}</p>
            </div>
        </>
    );
}

export default CountrySelect;