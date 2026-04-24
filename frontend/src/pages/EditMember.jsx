import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageContainer from "../components/PageContainer";
import MemberForm from "../components/MemberForm";
import Loader from "../components/Loader";
import { getMember, updateMember } from "../api/memberApi";

const EditMember = ({ setToast }) => {
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadMember = async () => {
      try {
        const response = await getMember(id);
        const member = response.data;
        setInitialValues({
          name: member.name,
          email: member.email,
          phone: member.phone,
          hobbies: (member.hobbies || []).join(", "),
          avatar: null,
        });
      } catch (error) {
        setToast({ type: "error", message: error.response?.data?.message || "Could not load member for edit" });
      } finally {
        setLoading(false);
      }
    };

    loadMember();
  }, [id, setToast]);

  const handleUpdate = async (payload) => {
    setSaving(true);
    try {
      await updateMember(id, payload);
      setToast({ type: "success", message: "Member updated successfully" });
      navigate(`/members/${id}`);
    } catch (error) {
      setToast({ type: "error", message: error.response?.data?.message || "Update failed" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageContainer title="Edit Member" subtitle="Update details and save changes">
      {loading ? <Loader text="Preparing edit form..." /> : <MemberForm initialValues={initialValues} onSubmit={handleUpdate} loading={saving} buttonLabel="Save Changes" />}
    </PageContainer>
  );
};

export default EditMember;
