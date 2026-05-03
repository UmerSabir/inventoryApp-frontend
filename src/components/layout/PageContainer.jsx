function PageContainer({ children }) {
  return (
    <main className="flex-1 bg-background text-white p-8">
      {children}
    </main>
  );
}

export default PageContainer;
