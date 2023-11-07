"use client";

import React, { useState } from "react";

import RegisterUser from "../api/registerUser";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const router = useRouter();

  const [formValues, setFormValues] = useState({
    username: "",
    email: "",
    password: "",
  });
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

    console.log("register button clicked");

    const newUser = formValues;

    if (
      newUser.username !== "" &&
      newUser.email !== "" &&
      newUser.email !== ""
    ) {
      setFormValues(() => ({
        username: "",
        email: "",
        password: "",
      }));

      const res = await RegisterUser(newUser);

      // res will be an object with 'error' or 'response + data'

      if (res.error) {
        setMessage(res.error.message);
      } else {
        console.log("res from successful registerForm: ", res);
        localStorage.setItem(
          "token",
          JSON.stringify(res?.response?.data?.session?.access_token || "")
        );
        router.push("/");
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div>
      <form>
        <div>
          <label>Username</label>
          <input
            type="username"
            name="username"
            id="username"
            value={formValues.username}
            onChange={(e) => handleChange(e)}
          />
        </div>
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
