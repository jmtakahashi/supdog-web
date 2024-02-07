"use client";

import React, { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import RegisterUser from "@/app/api/registerUser";

const RegisterForm = () => {
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState<String>("");

  const [success, setSuccess] = useState<Boolean>(false);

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
      formValues.email !== "" &&
      formValues.password !== "" &&
      formValues.confirmPassword !== ""
    ) {
      if (formValues.password === formValues.confirmPassword) {
        const newUser = { ...formValues };

        const res = await RegisterUser(newUser);

        // res will be an object with {error} or {data}
        if (res.error) {
          setMessage(res.error.message);
        } else {
          setFormValues(() => ({
            email: '',
            password: '',
            confirmPassword: '',
          }));
          
          setMessage("Please check your email to verify your signup!");
          setSuccess(true);
        }
      } else {
        setMessage("Passwords do not match!");
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div
      id="registerForm-container"
      className="self-center flex items-center justify-center flex-col"
    >
      <Image
        priority
        src="/supdog.gif"
        alt="SupDog logo"
        width={200}
        height={211}
        className="pt-4"
      />
      <form className="w-full p-4">
        <h1 className="text-2xl text-center p-4">Register</h1>
        <div className="mb-2">
          <label
            htmlFor="email"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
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
        <div className="mb-2">
          <label
            htmlFor="password"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.password}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="confirmPassword"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.confirmPassword}
            onChange={(e) => handleChange(e)}
          />
        </div>

        {success && message ? (
          <div id="success" className="py-2 px-6 text-center">
            <span className="font-bold">{message}</span>
          </div>
        ) : (
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              onClick={(e) => handleRegisterUser(e)}
            >
              Register
            </button>
          </div>
        )}
      </form>

      <div className="p-6">
        <Link href="/" className="text-white-500 font-semibold">
          Back to Login
        </Link>
      </div>

      {!success && message ? (
        <div id="notices">
          <span className="font-semibold">{message}</span>
        </div>
      ) : null}
    </div>
  );
};

export default RegisterForm;
