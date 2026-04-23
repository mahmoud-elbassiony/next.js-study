export default function Layout({
  children,
  orders,
  analytics,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  orders: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      {children}
      {orders}
      {analytics}
    </div>
  );
}
