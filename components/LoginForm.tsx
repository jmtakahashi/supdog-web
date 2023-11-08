"use client";

import React, { useState } from "react";

import Link from "next/link";

import LoginUser from "../api/loginUser";

interface LoginProps {
  setToken?: any;
  setUsername?: any;
  setUserId?: any;
}

const LoginForm: React.FC<LoginProps> = ({
  setToken,
  setUsername,
  setUserId,
}) => {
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
    <div>
      <form>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formValues.email}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            id="password"
            autoComplete="false"
            value={formValues.password}
            onChange={(e) => handleChange(e)}
          />
        </div>
      </form>
      <button onClick={(e) => handleLoginUser(e)}>Login</button>

      <div>
        Don&apos;t have account? Register <Link href="/register">here!</Link>
      </div>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default LoginForm;
