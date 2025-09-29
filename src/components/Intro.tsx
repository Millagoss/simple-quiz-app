export const Intro = ({ handleStartQuiz }: { handleStartQuiz: () => void }) => {
  return (
    <div className="flex flex-col gap-7">
      <p className="text-2xl font-semibold">Welcome to the Quiz App!</p>
      <button
        className="bg-blue-500 cursor-pointer text-white w-auto py-2 rounded"
        type="button"
        onClick={handleStartQuiz}
      >
        Start
      </button>
    </div>
  );
};
