"use client";

import React, { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";

import { useRouter } from "next/navigation";

import ResetPassword from "@/app/api/resetPassword";

const PasswordResetForm = () => {
  const router = useRouter();

  const [formValues, setFormValues] = useState({
    password: "",
    confirmPassword: "",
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

  /**
   * Step 2: Once the user is redirected back to your application,
   * ask the user to reset their password.
   */
  useEffect(() => {
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event == "PASSWORD_RECOVERY") {
        const newPassword = prompt(
          "What would you like your new password to be?"
        );
        const { data, error } = await supabase.auth.updateUser({
          password: newPassword,
        });

        if (data) alert("Password updated successfully!");
        if (error) alert("There was an error updating your password.");
      }
    });
  }, []);

  const handleResetPassword = async (e: any): Promise<void> => {
    e.preventDefault();

    if (formValues.password !== "" && formValues.confirmPassword !== "") {
      if (formValues.password !== formValues.confirmPassword) {
        setMessage("Passwords do not match!");
      } else {
        const newPassword = formValues.password;

        setFormValues(() => ({
          password: "",
          confirmPassword: "",
        }));

        const res = await ResetPassword(newPassword);

        // res will be an object with {error} or {data}
        if (res.error) {
          setMessage(res.error.message);
        } else {
          setMessage("Password reset!");
          router.push("/");
        }
      }
    } else {
      setMessage("Please enter a password and confirm!");
    }
  };

  return (
    <div
      id="passwordResetForm-container"
      className="flex items-center justify-center flex-col"
    >
      <Image
        src="/supdog-logo.png"
        width={200}
        height={211}
        alt="SupDog logo"
        className="pt-4"
      />
      <form className="w-full p-4">
        <h1 className="text-2xl text-center p-4">Enter a New Password</h1>
        <div className="mb-2">
          <label
            className="block text-gray-700 text-sm font-bold mb-1"
            htmlFor="password"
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
        <div>
          <label
            className="block text-gray-700 text-sm font-bold mb-1"
            htmlFor="confirmPassword"
          >
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            autoComplete="false"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.confirmPassword}
            onChange={(e) => handleChange(e)}
          />
        </div>
      </form>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        onClick={(e) => handleResetPassword(e)}
      >
        Set Password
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

export default PasswordResetForm;
