const AvatarFallback = ({ name, avatar }) => {
  if (avatar) {
    return <img src={`http://localhost:5000${avatar}`} alt={name} className="h-16 w-16 rounded-full object-cover" />;
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 font-bold text-slate-900">
      {initials || "NA"}
    </div>
  );
};

export default AvatarFallback;
