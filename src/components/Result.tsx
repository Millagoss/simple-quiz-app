import type { Dispatch, SetStateAction } from "react";
import type { UserResponse } from "@/types/userResponse";

export const Result = ({
  userResponse,
  setComponentState,
}: {
  userResponse: UserResponse;
  setComponentState: Dispatch<SetStateAction<"intro" | "question" | "result">>;
}) => {
  const calculatedResult = Object.values(userResponse).reduce((acc, curr) => {
    const { points, isCorrect } = curr;

    if (isCorrect) {
      return acc + points;
    }
    return acc;
  }, 0);

  return (
    <div className="flex flex-col gap-5">
      <p className="font-bold text-4xl">Result: {calculatedResult}</p>
      <button
        className="bg-blue-500 cursor-pointer text-white px-10 py-2 rounded"
        type="button"
        onClick={() => setComponentState("intro")}
      >
        Start Again
      </button>
    </div>
  );
};
