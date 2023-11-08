"use client";

import React, { useState } from "react";

import AddDog from "../api/addDog";

interface AddDogFormProps {
  userId: string;
}

type NewDog = {
  ownerId: string;
  name: string;
  breed: string;
  age: string;
};

const AddDogForm: React.FC<AddDogFormProps> = ({ userId }) => {
  const [formValues, setFormValues] = useState({
    name: "",
    breed: "",
    age: "",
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

    const newDog: NewDog = { ownerId: userId, ...formValues };

    if (newDog.name !== "") {
      setFormValues(() => ({
        name: "",
        breed: "",
        age: "",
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
    <div>
      <h2>Add a Dog</h2>
      <form>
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
          <label>Age</label>
          <input
            type="number"
            name="age"
            id="age"
            autoComplete="false"
            value={formValues.age}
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
