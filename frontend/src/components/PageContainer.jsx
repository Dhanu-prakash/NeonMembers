const PageContainer = ({ title, subtitle, children }) => {
  return (
    <main className="page-enter mx-auto w-full max-w-6xl px-4 py-8">
      <section className="mb-6">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 text-slate-300">{subtitle}</p>}
      </section>
      {children}
    </main>
  );
};

export default PageContainer;
