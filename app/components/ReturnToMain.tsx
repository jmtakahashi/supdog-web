"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ReturnToMain = () => {
  const router = useRouter();

  // Perform the redirect when the component mounts
  useEffect(() => {
    router.push("/");
  }, [router]);

  // Return null or any other JSX if needed
  return null;
};

export default ReturnToMain;
