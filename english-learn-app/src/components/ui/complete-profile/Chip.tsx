export default function Chip({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="rounded-full bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
      title="حذف"
    >
      {children} <span className="ms-1 text-gray-500">×</span>
    </button>
  );
}
