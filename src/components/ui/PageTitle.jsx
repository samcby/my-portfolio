export default function PageTitle({ title, children }) {
  return (
    <header className="page-header">
      <h1 className="page-heading">{title}</h1>
      {children}
    </header>
  );
}
