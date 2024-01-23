'use client'

import JSConfetti from 'js-confetti'; 

const PoopButton = () => {

  const jsConfetti = new JSConfetti();

  const handleClick = () => {
    jsConfetti.addConfetti({
      emojis: ['🦄'],
      emojiSize: 100,
      confettiNumber: 30,
    });
};

  return (
    <div>
      <button onClick={handleClick}>button</button>
    </div>
  );
};

export default PoopButton;