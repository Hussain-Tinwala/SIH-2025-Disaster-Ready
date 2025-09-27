// /src/components/Feedback.jsx
export default function Feedback({ score }) {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-drBlue text-white">
      <h2 className="text-4xl font-bold mb-6">Drill Completed!</h2>
      <p className="text-2xl mb-4">Your Score: {score}</p>
      <p className="text-lg max-w-xl text-center">
        Great job! Remember, following the correct steps during disasters saves lives.
      </p>
    </div>
  )
}
