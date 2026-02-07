export default function Button({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <button className="btn btn-primary w-64 rounded-full">{children}</button>;
}
