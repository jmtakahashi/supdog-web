"use client";

// Import necessary dependencies
import React, { useState, useEffect, ChangeEvent } from "react";
import Link from "next/link";

import GetDogs from "@/app/api/getDogs";
import DeleteDog from "@/app/api/deleteDog";

import { Dispatch, SetStateAction } from "react";

type Dog = {
  id: string;
  name: string;
};

// Define the DogsProps interface
interface DogsProps {
  selectedDog: Dog | null;
  setSelectedDog: Dispatch<SetStateAction<Dog | null>>;
}

// Define the Dogs component
const Dogs: React.FC<DogsProps> = ({ selectedDog, setSelectedDog }) => {
  const [dogs, setDogs] = useState<Dog[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    dog: "",
  });

  // Function to handle dog selection
  const handleSelectDog = async (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prevData) => ({ ...prevData, dog: value }));
  };

  // Function to handle dog deletion
  const handleDogDelete = async (id: string, name: string) => {
    // confirmation dialog box
    const confirmation = confirm(`Delete info for ${name}?`);

    if (confirmation) {
      await DeleteDog(id);

      const removedDog = document.querySelector(`div[data-id="${id}"]`);

      if (removedDog) removedDog.remove();

      if (selectedDog && selectedDog.id == id) setSelectedDog(null);
    }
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
      setIsLoading(true);

      try {
        const res = await GetDogs();

        if (res.data && res.data.length == 1) {
          setSelectedDog(res.data[0]);
        }

        setDogs(res.data || []); // Use an empty array if res.data is undefined
      } catch (error: any) {
        console.error("Error fetching dogs:", error.message);
      }

      setIsLoading(false);
    };

    getDogsData();
  }, [setSelectedDog]);

  return (
    <div id="dogs-container" className="w-full p-6">
      <div
        id="dogsHeading-container"
        className="flex justify-between items-center  mb-6"
      >
        <h2 className="text-xl font-bold">
          {!selectedDog ? (
            <>Who&apos;s pooping&#63;</>
          ) : (
            <>
              <span className="capitalize">{selectedDog.name}</span> is
              pooping&#33;
            </>
          )}
        </h2>

        <Link
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline"
          href="/addDog"
        >
          Add a Dog
        </Link>
      </div>
      {!isLoading ? (
        <>
          {dogs.length > 0 ? (
            <fieldset className="grid grid-cols-2 gap-4">
              {dogs.map((dog) => (
                <div
                  data-id={dog.id}
                  key={dog.id}
                  className={`w-full flex items-center justify-center ${
                    selectedDog?.id === dog.id ? "bg-brown-400" : "bg-blue-400"
                  } hover:bg-blue-500 py-2 px-4 rounded`}
                >
                  <label
                    htmlFor={dog.id}
                    className="w-full text-md font-bold text-center cursor-pointer uppercase"
                  >
                    <input
                      type="radio"
                      id={dog.id}
                      name="dog"
                      value={dog.id}
                      onChange={handleSelectDog}
                      className="hidden"
                    />
                    <span>{dog.name}</span>
                  </label>
                  <span
                    className="text-xs font-bold text-brown-900 cursor-pointer"
                    onClick={(e) => handleDogDelete(dog.id, dog.name)}
                  >
                    X
                  </span>
                </div>
              ))}
            </fieldset>
          ) : (
            <p className="text-xl text-center text-brown-900 font-bold p-4">
              Add a dog to get started!
            </p>
          )}
        </>
      ) : (
        <p className="text-xl text-center text-brown-900 font-bold p-4">
          Loading dogs...
        </p>
      )}
    </div>
  );
};

export default Dogs;
