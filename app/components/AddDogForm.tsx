"use client";

import React, { useState } from "react";

import { useRouter } from "next/navigation";

import AddDog from "../api/addDog";

type NewDog = {
  name: string;
  breed?: string;
  birthday?: string;
};

const AddDogForm = () => {
  const router = useRouter();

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
    <div className="min-h-screen flex items-center justify-center flex-col">
      <form className="w-full max-w-md p-6">
        <h1 className="text-2xl text-center p-8">Add a Dog</h1>
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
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
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Breed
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
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Birthday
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

      <div>{message ? message : null}</div>
    </div>
  );
};

export default AddDogForm;
