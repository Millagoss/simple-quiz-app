"use client";

import { useState } from "react";
import type { Question } from "@/types/question";
import type { UserResponse } from "@/types/userResponse";
import { Intro } from "./Intro";
import { Result } from "./Result";

export const Questions = ({ questions }: { questions: Question[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userResponse, setUserResponse] = useState<UserResponse>({});
  const [componentState, setComponentState] = useState<
    "intro" | "question" | "result"
  >("intro");

  const currentQuestion = questions[currentIndex];

  const handleStartQuiz = () => {
    setCurrentIndex(0);
    setComponentState("question");
    setUserResponse({});
  };

  const handleNextQuestion = () => {
    if (!userResponse[currentIndex]) {
      return alert("Please select an option");
    }

    if (currentIndex >= questions.length - 1) {
      setComponentState("result");
    } else {
      setCurrentIndex((p) => (p < questions.length - 1 ? p + 1 : p));
    }
  };

  const handleUserResponse = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setUserResponse((prev) => ({
      ...prev,
      [currentIndex]: {
        answer: value,
        isCorrect: value === currentQuestion.answer,
        points: currentQuestion.points,
      },
    }));
  };

  if (componentState === "intro") {
    return <Intro handleStartQuiz={handleStartQuiz} />;
  }

  if (componentState === "result") {
    return (
      <Result
        setComponentState={setComponentState}
        userResponse={userResponse}
      />
    );
  }
  console.log(userResponse, "response");
  return (
    <div className="space-y-4">
      <h2 className="text-4xl font-bold">{currentQuestion.title}</h2>
      <div className="flex flex-col gap-2">
        {currentQuestion.options.map((option) => (
          <div key={option} className="flex gap-2 cursor-pointer">
            <input
              type="radio"
              id={option}
              name="quiz-options"
              value={option}
              onChange={handleUserResponse}
              checked={userResponse[currentIndex]?.answer === option}
            />
            <label className="cursor-pointer" htmlFor={option}>
              {option}
            </label>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-10 w-full gap-4">
        <button
          className="border border-blue-500 text-blue-500 px-10 py-2 rounded"
          style={{
            cursor: currentIndex === 0 ? "not-allowed" : "pointer",
          }}
          type="button"
          onClick={() => setCurrentIndex((p) => (p > 0 ? p - 1 : p))}
        >
          Prev
        </button>
        <button
          className="bg-blue-500 cursor-pointer text-white px-10 py-2 rounded"
          type="button"
          onClick={handleNextQuestion}
        >
          {currentIndex === questions.length - 1 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
};
