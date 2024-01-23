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

    const newUser = formValues;

    if (
      newUser.username !== "" &&
      newUser.email !== "" &&
      newUser.password !== ""
    ) {
      setFormValues(() => ({
        username: "",
        email: "",
        password: "",
      }));

      const res = await RegisterUser(newUser);

      // res will be an object with {error} or {response, data}
      if (res.error) {
        setMessage(res.error.message);
      } else {
        const token: string = res?.response?.data?.session?.access_token || "";
        localStorage.setItem("token", JSON.stringify(token));

        // using narrowing to satisfy typescript
        if (res.data && res.data.length > 0) {
          const username: string = res.data[0].username || "";
          localStorage.setItem("username", JSON.stringify(username));
        }

        router.push("/");
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center flex-col">
      <form className="w-full max-w-md p-6">
        <h1 className="text-2xl text-center p-8">Register</h1>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Username
          </label>
          <input
            type="username"
            name="username"
            id="username"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.username}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            autoComplete="false"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.password}
            onChange={(e) => handleChange(e)}
          />
        </div>
      </form>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        onClick={(e) => handleRegisterUser(e)}
      >
        Register
      </button>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default RegisterForm;
