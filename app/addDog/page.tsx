export const metadata = {
  title: "Add a Dog",
};

import Link from "next/link";

import AddDogForm from "@/app/components/AddDogForm";

export default function AddDog() {
  return (
    <main>
      <AddDogForm />
      <Link href="/">Back to Home</Link>
    </main>
  );
}
