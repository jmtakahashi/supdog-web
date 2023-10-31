"use client";

import React, { useState } from "react";

const RegisterForm = () => {
  const [formValues, setFormValues] = useState({ email: "", password: "" });

  function handleChange(e) {
    e.preventDefault();

    const name = e.target.name;
    const value = e.target.value;

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));
  }

  const handleRegisterUser = () => {
    const newUser = formValues;

    // database code here
  };

  return (
    <div>
      <form>
        <div>
          <label>Email</label>
          <input
            type="text"
            name="email"
            id="email"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            id="password"
            autoComplete="false"
            value={formValues.password}
            onChange={(e) => handleChange(e)}
          />
        </div>
      </form>
      <button onClick={handleRegisterUser}>Registerg</button>
    </div>
  );
};

export default RegisterForm;
