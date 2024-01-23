"use client";

import React, { useState } from "react";

import Link from "next/link";

import LoginUser from "../api/loginUser";

interface LoginProps {
  setToken?: any;
  setUsername?: any;
}

const LoginForm: React.FC<LoginProps> = ({ setToken, setUsername }) => {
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

      // res will be an object with 'error' or 'response + users'

      if (res.error) {
        setMessage(res.error.message);
      } else {
        const token: string = res?.response?.data?.session?.access_token || "";
        const userId: string = res?.response?.data?.user?.id || "";

        const users: any[] = res?.users || [];
        const username: string = users[0].username || "";

        localStorage.setItem("token", JSON.stringify(token));
        localStorage.setItem("username", JSON.stringify(username));

        setToken(token);
        setUsername(username);
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center flex-col">
      <form className="w-full max-w-md p-6">
        <h1 className="text-2xl text-center p-8">Login</h1>
        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="true"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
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
        onClick={(e) => handleLoginUser(e)}
      >
        Login
      </button>

      <div className="m-3">
        Don&apos;t have account?{" "}
        <Link href="/register" className="text-blue-500 font-semibold">
          Register here!
        </Link>
      </div>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default LoginForm;
