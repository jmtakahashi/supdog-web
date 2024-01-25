"use client";

import JSConfetti from "js-confetti";

interface PoopButtonProps {
  handleAddPoop: Function;
}

const PoopButton: React.FC<PoopButtonProps> = ({ handleAddPoop }) => {
  const jsConfetti = new JSConfetti();

  const handleClick = () => {
    jsConfetti.addConfetti({
      emojis: ["💩", "🚀", "🎉"],
      emojiSize: 35,
      confettiNumber: 100,
    });
    handleAddPoop();
  };

  return (
    <div>
      <button
        className="w-full bg-brown-700 hover:bg-brown-800 text-xl text-white font-bold py-4 px-4 rounded focus:outline-none focus:shadow-outline mb-6"
        onClick={handleClick}
      >
        Add Log
      </button>
    </div>
  );
};

export default PoopButton;
