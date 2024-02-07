"use client";

import React, { useEffect, useState, useContext } from "react";

import Link from "next/link";
import Image from "next/image";

import { useRouter } from "next/navigation";

import UpdateUser from "@/app/api/upateUser";
import LoginUser from "@/app/api/loginUser";

// context
import { AuthContext } from "@/app/auth-provider";

interface PasswordResetProps {
  session: any;
}

const PasswordResetForm: React.FC<PasswordResetProps> = ({ session }) => {
  const router = useRouter();

  // context provider
  const [context, setContext] = useContext(AuthContext);

  const [formValues, setFormValues] = useState({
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

  const handleResetPassword = async (e: any): Promise<void> => {
    e.preventDefault();

    if (formValues.password !== "" && formValues.confirmPassword !== "") {
      if (formValues.password !== formValues.confirmPassword) {
        setMessage("Passwords do not match!");
      } else {
        const newPassword: string = formValues.password;

        setFormValues(() => ({
          password: "",
          confirmPassword: "",
        }));

        const res = await UpdateUser(newPassword);

        // res will be an object with {error} or {data}
        if (res.error) {
          setMessage(res.error.message);
        } else {
          // session is passed from page.tsx so we have access to our token & email
          const token: string = session.access_token;
          const username: string = session.user.user_metadata.username;

          // set localStorage
          localStorage.setItem("token", JSON.stringify(token));
          localStorage.setItem("username", JSON.stringify(username));

          setContext({ token, username });

          setMessage(
            "Password reset! You will be redirected to the home page..."
          );
          setSuccess(true);
        }
      }
    } else {
      setMessage("Please enter a password and confirm!");
    }
  };

  useEffect(() => {
    if (success === true) {
      const redirectTimer = setTimeout(() => router.push("/"), 5000);
    }
  }, [success, router]);

  return (
    <div
      id="passwordResetForm-container"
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
        <h1 className="text-2xl text-center p-4">Enter a New Password</h1>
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
              onClick={(e) => handleResetPassword(e)}
            >
              Set Password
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

export default PasswordResetForm;
