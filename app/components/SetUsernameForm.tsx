"use client";

import React, { useState, useContext } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import SetUsername from "@/app/api/setUsername";

// context
import { AuthContext } from "@/app/auth-provider";

const SetUsernameForm = ({ session }: any) => {
  const router = useRouter();

  // context provider
  const [context, setContext] = useContext(AuthContext);

  const [formValues, setFormValues] = useState({
    username: "",
  });
  const [message, setMessage] = useState<String>("");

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

    if (formValues.username !== "") {
      const username: string = formValues.username;

      const id: string = session.user.id;
      const token: string = session.access_token;

      setFormValues(() => ({ username: "" }));

      const res = await SetUsername(id, username);

      // res will be an object with {error} or {data}
      if (res.error) {
        setMessage(res.error.message);
      } else {
        // set localStorage
        localStorage.setItem("token", JSON.stringify(token));
        localStorage.setItem("username", JSON.stringify(username));

        setContext({ token, username });

        setMessage("Username set!");

        router.refresh();
      }
    } else {
      setMessage("Please enter a username!");
    }
  };

  return (
    <div
      id="sendLoginLinkEmailForm-container"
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
        <h1 className="text-2xl text-center p-4">Set Your Username</h1>
        <div className="mb-4">
          <input
            type="text"
            name="username"
            id="username"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.username}
            onChange={(e) => handleChange(e)}
            placeholder="Username"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={(e) => handleSubmitEmail(e)}
          >
            Set Username
          </button>
        </div>
      </form>

      {message ? (
        <div id="notices">
          <span className="font-semibold">{message}</span>
        </div>
      ) : null}
    </div>
  );
};

export default SetUsernameForm;
