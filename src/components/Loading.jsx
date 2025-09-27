// /src/components/Loading.jsx
export default function Loading() {
  return (
    <div className="absolute inset-0 bg-black flex flex-col items-center justify-center text-white">
      <h2 className="text-3xl font-bold">LOADING SIMULATION...</h2>
      <p className="text-lg mt-2">Please wait.</p>
    </div>
  );
}