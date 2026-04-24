import { Link } from "react-router-dom";
import PageContainer from "../components/PageContainer";
import StatCard from "../components/StatCard";

const Home = ({ totalMembers }) => {
  return (
    <PageContainer title="Modern Member Dashboard" subtitle="A beginner-friendly, startup-style MERN project">
      <section className="glass-card mb-6 text-left">
        <h2 className="text-2xl font-bold">Manage your community like a pro</h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          Add profiles, browse members, and update records with a smooth premium dashboard experience.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link className="neon-button" to="/add-member">
            Add New Member
          </Link>
          <Link className="rounded-xl border border-white/20 px-4 py-2 hover:bg-white/10" to="/members">
            View Members
          </Link>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Members" value={totalMembers} />
        <StatCard label="Active Theme" value="Neon Glass" />
        <StatCard label="Tech Stack" value="MERN" />
      </section>
    </PageContainer>
  );
};

export default Home;
