const StatCard = ({ label, value }) => {
  return (
    <article className="glass-card interactive-scale text-center">
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-bold text-cyan-300">{value}</p>
    </article>
  );
};

export default StatCard;
