"use client";

import React, { useState } from "react";

import AddDog from "../api/addDog";

type NewDog = {
  name: string;
  breed: string;
  birthday: string;
};

const AddDogForm = () => {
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
      }
    } else {
      setMessage("Please fill in dog's name!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center flex-col">
      <form>
        <h1>Add a Dog</h1>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={formValues.name}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>Breed</label>
          <input
            type="text"
            name="breed"
            id="breed"
            value={formValues.breed}
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <label>Birthday</label>
          <input
            type="date"
            name="birthday"
            id="birthday"
            autoComplete="false"
            value={formValues.birthday}
            onChange={(e) => handleChange(e)}
          />
        </div>
      </form>
      <button onClick={(e) => handleAddDog(e)}>Add Dog</button>

      <div>{message ? message : null}</div>
    </div>
  );
};

export default AddDogForm;
