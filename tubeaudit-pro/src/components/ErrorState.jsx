export default function ErrorState({ message }) {
  if (!message) return null;

  return (
    <div className="border border-red-300 bg-red-50 text-red-700 p-4 rounded-lg mb-4">
      <p className="font-semibold">Something went wrong</p>
      <p className="text-sm">{message}</p>
    </div>
  );
}
