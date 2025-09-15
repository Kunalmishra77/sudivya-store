// pages/profile/EditProfilePage.tsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import { User, login } from "../../features/authSlice";
import { useNavigate } from "react-router-dom";

const EditProfilePage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.auth.user);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(user?.avatar || "");

  if (!user) return <div className="container my-5">Please login to edit profile</div>;

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create updated user object
    const updatedUser: User = {
      ...user,
      name,
      email,
      avatar: preview, // For now, just store the preview URL
    };

    // Update Redux store
    dispatch(login(updatedUser));

    // Navigate back to profile
    navigate("/profile");
  };

  return (
    <div className="container pt-5 my-5">
      <h3 className="mb-4">Edit Profile</h3>
      <form onSubmit={handleSubmit} className="shadow-sm p-4 rounded bg-white">
        <div className="mb-3 text-center">
          <img
            src={preview || "/images/default-avatar.png"}
            alt="Avatar Preview"
            className="rounded-circle"
            style={{ width: "120px", height: "120px", objectFit: "cover" }}
          />
          <input
            type="file"
            accept="image/*"
            className="form-control mt-2"
            onChange={handleAvatarChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-maroon w-100">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProfilePage;
