"use client";

import React, { useState } from "react";

import RegisterUser from "../api/registerUser";

const RegisterForm = () => {
  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const name = e.target.name;
    const value = e.target.value;

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));
  };

  const handleRegisterUser = async (e: any): Promise<void> => {
    e.preventDefault();

    const newUser = formValues;

    if (newUser.email !== "" && newUser.email !== "") {
      setFormValues(() => ({
        email: "",
        password: "",
      }));

      const res = await RegisterUser(newUser);

      setMessage(res.message);
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div>
      <form>
        <div>
          <label>Email</label>
          <input
            type="email"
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
      <button onClick={(e) => handleRegisterUser(e)}>Register</button>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default RegisterForm;
