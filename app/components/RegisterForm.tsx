"use client";

import React, { useState, useContext } from "react";

import Link from "next/link";
import Image from "next/image";

import { useRouter } from "next/navigation";

import RegisterUser from "@/app/api/registerUser";

// context
import { AuthContext } from "@/app/auth-provider";

const RegisterForm = () => {
  const router = useRouter();

  // context provider
  const [context, setContext] = useContext(AuthContext);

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

    if (
      formValues.username !== "" &&
      formValues.email !== "" &&
      formValues.password !== ""
    ) {
      const newUser = formValues;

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

        const users: any[] = res?.data || [];
        const username: string = users[0].username || "";

        localStorage.setItem("token", JSON.stringify(token));
        localStorage.setItem("username", JSON.stringify(username));

        setContext({ token, username });

        router.refresh();
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div
      id="registerForm-container"
      className="flex items-center justify-center flex-col"
    >
      <Image
        src="/supdog-logo.png"
        alt="SupDog logo"
        width={200}
        height={211}
        className="pt-4"
      />
      <form className="w-full p-4">
        <h1 className="text-2xl text-center p-4">Register</h1>
        <div className="mb-2">
          <label className="block text-gray-700 text-sm font-bold mb-1">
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
        <div className="mb-2">
          <label className="block text-gray-700 text-sm font-bold mb-1">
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
          <label className="block text-gray-700 text-sm font-bold mb-1">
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

      <div className="p-6">
        <Link href="/" className="text-white-500 font-semibold">
          Back to Login
        </Link>
      </div>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default RegisterForm;
