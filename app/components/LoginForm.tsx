"use client";

import React, { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import LoginUser from "@/app/api/loginUser";
import { useRouter } from "next/navigation";

interface LoginProps {
  setContext?: any;
}

const LoginForm: React.FC<LoginProps> = ({ setContext }) => {
  const router = useRouter();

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

        const users: any[] = res?.users || [];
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
      <form className="w-full p-4" action="/auth/login" method="post">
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
            autoComplete="true"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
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

      <div className="p-6">
        <p>
          Don&apos;t have account?{" "}
          <Link href="/register" className="text-white-500 font-semibold">
            Register here!
          </Link>
        </p>
      </div>

      <div>
        {message ? (
          <>
            <p className="text-center">{message}</p>
            <p className="text-center">
              Forgot password?{" "}
              <Link
                href="/forgotPassword"
                className="text-white-500 font-semibold"
              >
                Click here!
              </Link>
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default LoginForm;
