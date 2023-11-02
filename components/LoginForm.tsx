"use client";

import React, { useState } from "react";

import Link from "next/link";

import LoginUser from "../api/loginUser";

const LoginForm = () => {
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

  const handleLoginUser = async (e: any): Promise<void> => {
    e.preventDefault();

    const user = formValues;

    if (user.email !== "" && user.email !== "") {
      setFormValues(() => ({
        email: "",
        password: "",
      }));

      const res = await LoginUser(user);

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
      <button onClick={(e) => handleLoginUser(e)}>Login</button>

      <div>
        Don't have account? Register <Link href="#">here!</Link>
      </div>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default LoginForm;
