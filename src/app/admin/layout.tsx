export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{`body { cursor: auto !important; } * { cursor: auto !important; }`}</style>
      <div>
        {children}
      </div>
    </>
  );
}
