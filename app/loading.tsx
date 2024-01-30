import Image from "next/image";

export default function Loading() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center">
      <Image
        priority
        src="/supdog-logo.png"
        alt="SupDog logo"
        width={200}
        height={211}
      />
    </main>
  );
}
