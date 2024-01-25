"use client";

import React, { useState, useContext } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import AddDog from "@/app/api/addDog";
import Header from "@/app/components/Header";

// context
import { AuthContext } from "@/app/auth-provider";

type NewDog = {
  name: string;
  breed?: string;
  birthday?: string;
};

const AddDogForm = () => {
  const router = useRouter();

  // context provider
  const [context, setContext] = useContext(AuthContext);
  const { token } = context;

  const [formValues, setFormValues] = useState({
    name: "",
    breed: "",
    birthday: "",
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

  const handleAddDog = async (e: any): Promise<void> => {
    e.preventDefault();

    if (formValues.name !== "") {
      const newDog: NewDog = { ...formValues };

      console.log(newDog);

      setFormValues(() => ({
        name: "",
        breed: "",
        birthday: "",
      }));

      const res = await AddDog(newDog);

      // res will be an object with 'error' or 'response + data'

      if (res.error) {
        setMessage(res.error.message);
      } else {
        setMessage(`Successfully added ${res.data[0].name}`);
        router.push("/");
      }
    } else {
      setMessage("Please fill in dog's name!");
    }
  };

  return (
    <>
      <Header token={token} />
      <div
        id="addDogForm-container"
        className=" flex items-center justify-center flex-col"
      >
        <form className="w-full max-w-md p-4">
          <h1 className="text-2xl text-center p-4">Add a Dog</h1>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm font-bold mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={formValues.name}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className="mb-2">
            <label className="block text-gray-700 text-sm font-bold mb-1">
              Breed (optional)
            </label>
            <input
              type="text"
              name="breed"
              id="breed"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={formValues.breed}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-1">
              Birthday (optional)
            </label>
            <input
              type="date"
              name="birthday"
              id="birthday"
              autoComplete="false"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={formValues.birthday}
              onChange={(e) => handleChange(e)}
            />
          </div>
        </form>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={(e) => handleAddDog(e)}
        >
          Add Dog
        </button>

        <div className="p-6">
          <Link href="/" className="text-white-500 font-semibold">
            Back to Pooping
          </Link>
        </div>

        <div>{message ? message : null}</div>
      </div>
    </>
  );
};

export default AddDogForm;
