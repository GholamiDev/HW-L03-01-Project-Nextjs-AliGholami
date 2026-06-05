export default function FieldLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="mb-1 block text-sm font-semibold text-gray-800">
      {children} {required ? <span className="text-red-600">*</span> : null}
    </label>
  );
}
