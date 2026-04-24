import { useState } from "react";
import { FaEnvelope, FaImage, FaPhone, FaUser } from "react-icons/fa";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  hobbies: "",
  avatar: null,
};

const MemberForm = ({ initialValues, onSubmit, loading, buttonLabel }) => {
  const [formData, setFormData] = useState(initialValues || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required";
    if (!formData.email.includes("@")) nextErrors.email = "Enter a valid email";
    if (!formData.phone.trim()) nextErrors.phone = "Phone is required";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    // Beginners: FormData is required because we send text + image in one request.
    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("phone", formData.phone);
    payload.append("hobbies", formData.hobbies);
    if (formData.avatar) payload.append("avatar", formData.avatar);

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-4">
      <label className="block">
        <span className="mb-1 flex items-center gap-2 text-sm"><FaUser /> Name</span>
        <input name="name" value={formData.name} onChange={handleChange} className="w-full rounded-lg border border-white/20 bg-slate-900/60 px-3 py-2 outline-none focus:border-cyan-400" />
        {errors.name && <p className="mt-1 text-xs text-rose-300">{errors.name}</p>}
      </label>

      <label className="block">
        <span className="mb-1 flex items-center gap-2 text-sm"><FaEnvelope /> Email</span>
        <input name="email" value={formData.email} onChange={handleChange} className="w-full rounded-lg border border-white/20 bg-slate-900/60 px-3 py-2 outline-none focus:border-cyan-400" />
        {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email}</p>}
      </label>

      <label className="block">
        <span className="mb-1 flex items-center gap-2 text-sm"><FaPhone /> Phone</span>
        <input name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded-lg border border-white/20 bg-slate-900/60 px-3 py-2 outline-none focus:border-cyan-400" />
        {errors.phone && <p className="mt-1 text-xs text-rose-300">{errors.phone}</p>}
      </label>

      <label className="block">
        <span className="mb-1 text-sm">Hobbies (comma separated)</span>
        <input name="hobbies" value={formData.hobbies} onChange={handleChange} className="w-full rounded-lg border border-white/20 bg-slate-900/60 px-3 py-2 outline-none focus:border-cyan-400" />
      </label>

      <label className="block">
        <span className="mb-1 flex items-center gap-2 text-sm"><FaImage /> Avatar</span>
        <input name="avatar" type="file" accept="image/*" onChange={handleChange} className="w-full text-sm" />
      </label>

      <button type="submit" disabled={loading} className="neon-button w-full disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Please wait..." : buttonLabel}
      </button>
    </form>
  );
};

export default MemberForm;
