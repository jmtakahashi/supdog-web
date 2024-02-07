"use client";

import React, { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import SendLoginLinkEmail from "@/app/api/sendLoginLinkEmail";

const SendLoginLinkEmailForm = () => {
  const [formValues, setFormValues] = useState({
    email: "",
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

  const handleSubmitEmail = async (e: any): Promise<void> => {
    e.preventDefault();

    if (formValues.email !== "") {
      const emailAddress: string = formValues.email;

      setFormValues(() => ({
        email: "",
      }));

      const res = await SendLoginLinkEmail(emailAddress);

      // res will be an object with {error} or {data}
      if (res.error) {
        setMessage(res.error.message);
      } else {
        setMessage("One time login link sent! Please check your email.");
        setSuccess(true);
      }
    } else {
      setMessage("Please enter your email address!");
    }
  };

  return (
    <div
      id="sendLoginLinkEmailForm-container"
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
        <h1 className="text-2xl text-center p-4">Forgot Password</h1>
        <p className="text-center p-4 pt-0">
          Enter your email address to receive a login link.
        </p>
        <div className="mb-4">
          <input
            type="email"
            name="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
            placeholder="Email address"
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
              onClick={(e) => handleSubmitEmail(e)}
            >
              Send Login Link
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

export default SendLoginLinkEmailForm;
