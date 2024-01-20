"use client";

// Import necessary dependencies
import React, { useState, useEffect, ChangeEvent } from "react";
import LogPoop from "@/api/logPoop";
import Link from "next/link";

import GetDogs, { Dog } from "../api/getDogs";

import { Dispatch, SetStateAction } from "react";

// Define the DogsProps interface
interface DogsProps {
  setSelectedDog: Dispatch<SetStateAction<Dog | null>>;
}

// Define the Dogs component
const Dogs: React.FC<DogsProps> = ({ setSelectedDog }) => {
  const [dogs, setDogs] = useState<Dog[]>([]);

  const [formData, setFormData] = useState({
    dog: "",
  });

  // Function to handle dog selection
  const handleSelectDog = async (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prevData) => ({ ...prevData, dog: value }));
  };

  // when form data updates, get the selected dog
  useEffect(() => {
    let selectedDogId: string = formData.dog;

    // get the dog whose id was selected
    let selectedDog: Dog | undefined = dogs.find(
      (dog) => dog.id == selectedDogId
    );

    if (selectedDog) {
      setSelectedDog(selectedDog);
    }
  }, [formData, dogs, setSelectedDog]);

  // Fetch dogs data on component mount
  useEffect(() => {
    const getDogsData = async () => {
      try {
        const res = await GetDogs();
        setDogs(res.data || []); // Use an empty array if res.data is undefined
      } catch (error: any) {
        console.error("Error fetching dogs:", error.message);
      }
    };

    getDogsData();
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Who&apos;s pooping?</h1>

      <fieldset className="mb-6">
        {dogs.map((dog) => (
          <div key={dog.id} className="flex items-center mb-2">
            <label htmlFor={dog.id} className="text-lg cursor-pointer">
              <input
                type="radio"
                id={dog.id}
                name="dog"
                value={dog.id}
                onChange={handleSelectDog}
                className="mr-2"
              />

              <span>{dog.name}</span>
            </label>
          </div>
        ))}
      </fieldset>

      <p className="text-blue-500">
        <Link href="/addDog">Add a Dog</Link>
      </p>
    </div>
  );
};

export default Dogs;
