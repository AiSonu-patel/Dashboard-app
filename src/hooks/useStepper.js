import { useState } from "react";

export const useStepper = (steps) => {

  const [step, setStep] = useState(0);
  
  return {
    step,
    next: () => setStep((s) => Math.min(s + 1, steps - 1)),
    back: () => setStep((s) => Math.max(s - 1, 0)),
    reset: () => setStep(0),
  };
};
