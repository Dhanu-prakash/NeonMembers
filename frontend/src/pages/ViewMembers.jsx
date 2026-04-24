import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaEdit } from "react-icons/fa";
import PageContainer from "../components/PageContainer";
import AvatarFallback from "../components/AvatarFallback";
import Loader from "../components/Loader";
import { deleteMember } from "../api/memberApi";
import StatCard from "../components/StatCard";

const ViewMembers = ({ members, loading, refreshMembers, setToast }) => {
  const [query, setQuery] = useState("");
  const [hobbyFilter, setHobbyFilter] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const searchable = `${member.name} ${member.email}`.toLowerCase();
      const hobbies = (member.hobbies || []).join(" ").toLowerCase();
      return searchable.includes(query.toLowerCase()) && hobbies.includes(hobbyFilter.toLowerCase());
    });
  }, [members, query, hobbyFilter]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteMember(id);
      setToast({ type: "success", message: "Member deleted" });
      await refreshMembers();
    } catch (error) {
      setToast({ type: "error", message: error.response?.data?.message || "Delete failed" });
    } finally {
      setDeletingId("");
    }
  };

  return (
    <PageContainer title="View Members" subtitle="Search and filter your community records">
      <section className="mb-6 grid gap-4 md:grid-cols-2">
        <input
          placeholder="Search by name or email"
          className="glass-card w-full bg-transparent"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <input
          placeholder="Filter by hobby"
          className="glass-card w-full bg-transparent"
          value={hobbyFilter}
          onChange={(event) => setHobbyFilter(event.target.value)}
        />
      </section>

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Total Members" value={members.length} />
        <StatCard label="Showing" value={filteredMembers.length} />
        <StatCard label="Search Query" value={query ? "Active" : "None"} />
      </section>

      {loading ? (
        <Loader text="Fetching members..." />
      ) : (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => (
            <article key={member._id} className="glass-card interactive-scale">
              <div className="mb-4 flex items-center gap-3">
                <AvatarFallback name={member.name} avatar={member.avatar} />
                <div>
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-slate-300">{member.email}</p>
                </div>
              </div>
              <div className="mb-4 flex flex-wrap gap-2">
                {(member.hobbies || []).map((hobby) => (
                  <span key={hobby} className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs">
                    {hobby}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Link to={`/members/${member._id}`} className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10">
                  Details
                </Link>
                <Link to={`/edit-member/${member._id}`} className="rounded-lg border border-emerald-300/40 px-3 py-2 text-sm hover:bg-emerald-500/20">
                  <FaEdit className="inline" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(member._id)}
                  disabled={deletingId === member._id}
                  className="rounded-lg border border-rose-300/40 px-3 py-2 text-sm hover:bg-rose-500/20"
                >
                  <FaTrash className="inline" /> {deletingId === member._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </PageContainer>
  );
};

export default ViewMembers;
