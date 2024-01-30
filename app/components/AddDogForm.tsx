"use client";

import React, { useState, useContext } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import AddDog from "@/app/api/addDog";

const AddDogForm = () => {
  const router = useRouter();

  const [formValues, setFormValues] = useState({
    name: "",
    breed: "",
    birthday: "",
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

  const handleAddDog = async (e: any): Promise<void> => {
    e.preventDefault();

    if (formValues.name !== "") {
      const newDog = { ...formValues };

      setFormValues(() => ({
        name: "",
        breed: "",
        birthday: "",
      }));

      const res = await AddDog(newDog);

      // res will be an object with {error} or {response, data}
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
    <div
      id="addDogForm-container"
      className=" flex items-center justify-center flex-col"
    >
      <form className="w-full max-w-md p-4">
        <h1 className="text-2xl text-center p-4">Add a Dog</h1>
        <div className="mb-2">
          <label
            htmlFor="name"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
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
          <label
            htmlFor="breed"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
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
        <div className="mb-4">
          <label
            htmlFor="birthday"
            className="block text-gray-700 text-sm font-bold mb-1"
          >
            Birthday (optional)
          </label>
          <input
            type="date"
            name="birthday"
            id="birthday"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={formValues.birthday}
            onChange={(e) => handleChange(e)}
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={(e) => handleAddDog(e)}
          >
            Add Dog
          </button>
        </div>
      </form>

      <div className="p-6">
        <Link href="/" className="text-white-500 font-semibold">
          Back to Pooping
        </Link>
      </div>

      {message ? (
        <div id="notices">
          <span className="font-semibold">{message}</span>
        </div>
      ) : null}
    </div>
  );
};

export default AddDogForm;
