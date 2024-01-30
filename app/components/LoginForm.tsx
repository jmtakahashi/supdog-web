"use client";

import React, { useState, useContext } from "react";

import Link from "next/link";
import Image from "next/image";

import { useRouter } from "next/navigation";

import LoginUser from "@/app/api/loginUser";

// context
import { AuthContext } from "@/app/auth-provider";

const LoginForm = () => {
  const router = useRouter();

  // context provider
  const [context, setContext] = useContext(AuthContext);

  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [message, setMessage] = useState<String>("");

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

    if (formValues.email !== "" && formValues.password !== "") {
      const user = { ...formValues };

      setFormValues(() => ({
        email: "",
        password: "",
      }));

      const res = await LoginUser(user);

      // res will be an object with {error} or {data}
      if (res.error) {
        setMessage(res.error.message);
      } else {
        if (res.data.user && res.data.session) {
          const token = res.data.session.access_token;
          const username = res.data.user.user_metadata.username;

          // set localStorage
          localStorage.setItem("token", JSON.stringify(token));
          localStorage.setItem("username", JSON.stringify(username));

          setContext({ token, username });

          router.refresh();
        } else {
          // if res.data comes back with user and session null, no login occured
          setMessage("Whoops, something went wrong!  Please try again!");
        }
      }
    } else {
      setMessage("Please fill in all fields!");
    }
  };

  return (
    <div
      id="loginForm-container"
      className="self-center flex items-center justify-center flex-col"
    >
      <Image
        src="/supdog-logo.png"
        alt="SupDog logo"
        width={200}
        height={211}
        className="pt-4"
      />
      <form className="w-full p-4">
        <h1 className="text-2xl text-center p-4">Login</h1>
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
        <div className="mb-4">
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

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={(e) => handleLoginUser(e)}
          >
            Login
          </button>
        </div>
      </form>

      <div className="p-6 text-center">
        <p className="mb-2">
          Don&apos;t have account?{" "}
          <Link href="/register" className="text-white-500 font-semibold">
            Register here!
          </Link>
        </p>
        <p>
          Forgot password?{" "}
          <Link href="/forgotPassword" className="text-white-500 font-semibold">
            Click here!
          </Link>
        </p>
      </div>

      {message ? (
        <div id="notices">
          <span className="font-semibold">{message}</span>
        </div>
      ) : null}
    </div>
  );
};

export default LoginForm;
