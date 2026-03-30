import { useState } from "react";

function PhoneField() {
    const [phone, setPhone] = useState("");

    function handleChange(e) {
        const value = e.target.value.replace(/\D/g, ""); // remove non-digits
        setPhone(value);
    }

    return (
        <>
            <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={handleChange}
            />
        </>
    );
}

export default PhoneField;