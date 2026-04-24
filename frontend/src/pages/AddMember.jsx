import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MemberForm from "../components/MemberForm";
import PageContainer from "../components/PageContainer";
import { createMember } from "../api/memberApi";

const AddMember = ({ setToast }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreate = async (payload) => {
    setLoading(true);
    try {
      await createMember(payload);
      setToast({ type: "success", message: "Member created successfully" });
      navigate("/members");
    } catch (error) {
      setToast({ type: "error", message: error.response?.data?.message || "Failed to create member" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer title="Add Member" subtitle="Fill out the form below to create a new profile">
      <MemberForm onSubmit={handleCreate} loading={loading} buttonLabel="Create Member" />
    </PageContainer>
  );
};

export default AddMember;
