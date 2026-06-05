export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-3xl border border-gray-100 bg-white shadow-sm",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
