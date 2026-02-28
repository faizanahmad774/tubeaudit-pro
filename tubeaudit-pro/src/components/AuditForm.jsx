export default function AuditForm({ value, onChange, onSubmit, loading }) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-1">
        YouTube Channel URL / @handle / ID
      </label>

      <input
        className="border p-3 w-full rounded-lg focus:outline-none focus:ring"
        placeholder="https://youtube.com/@channel"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
      />

      <button
        onClick={onSubmit}
        disabled={loading || !value}
        className="mt-3 bg-black text-white px-5 py-2 rounded-lg disabled:opacity-50"
      >
        {loading ? "Auditing..." : "Run Audit"}
      </button>
    </div>
  );
}
