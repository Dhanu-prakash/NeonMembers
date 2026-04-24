import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageContainer from "../components/PageContainer";
import Loader from "../components/Loader";
import AvatarFallback from "../components/AvatarFallback";
import { getMember } from "../api/memberApi";

const MemberDetail = ({ setToast }) => {
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const loadMember = async () => {
      try {
        const response = await getMember(id);
        setMember(response.data);
      } catch (error) {
        setToast({ type: "error", message: error.response?.data?.message || "Could not load member" });
      } finally {
        setLoading(false);
      }
    };

    loadMember();
  }, [id, setToast]);

  return (
    <PageContainer title="Member Profile" subtitle="Detailed view of selected member">
      {loading ? (
        <Loader text="Loading profile..." />
      ) : (
        member && (
          <article className="glass-card">
            <div className="mb-5 flex items-center gap-4">
              <AvatarFallback name={member.name} avatar={member.avatar} />
              <div>
                <h2 className="text-2xl font-bold">{member.name}</h2>
                <p className="text-slate-300">{member.email}</p>
              </div>
            </div>
            <p className="mb-3"><strong>Phone:</strong> {member.phone}</p>
            <div className="mb-5 flex flex-wrap gap-2">
              {(member.hobbies || []).map((hobby) => (
                <span key={hobby} className="rounded-full bg-purple-500/20 px-3 py-1 text-xs">
                  {hobby}
                </span>
              ))}
            </div>
            <Link className="neon-button inline-block" to={`/edit-member/${member._id}`}>
              Edit Profile
            </Link>
          </article>
        )
      )}
    </PageContainer>
  );
};

export default MemberDetail;
