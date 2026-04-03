import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

const ProfileManagement = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    avatar: "",
    bio: "",
    expertise: "",
    yearsOfExperience: "",
    qualifications: [""],
    availability: "",
    pricing: "",
  });

  // 🔹 Fetch mentor profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/api/mentors/profile", {
          withCredentials: true,
        });

        const data = res.data;

        setProfile({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          avatar: data.avatar || "",
          bio: data.bio || "",
          expertise: data.expertise || "",
          yearsOfExperience: data.yearsOfExperience || "",
          qualifications: data.qualifications || [""],
          availability: data.availability || "",
          pricing: data.pricing || "",
        });
      } catch (err) {
        console.error("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // 🔹 Qualification handlers
  const updateQualification = (index, value) => {
    const updated = [...profile.qualifications];
    updated[index] = value;
    setProfile((prev) => ({ ...prev, qualifications: updated }));
  };

  const addQualification = () => {
    setProfile((prev) => ({
      ...prev,
      qualifications: [...prev.qualifications, ""],
    }));
  };

  const removeQualification = (index) => {
    setProfile((prev) => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index),
    }));
  };

  // 🔹 Save Profile (Backend Integration)
  const handleSave = async () => {
    try {
      setSaving(true);

      await axios.put("/api/mentors/profile", profile, {
        withCredentials: true,
      });

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center p-4">
        <div className="spinner-border text-primary" />
        <p className="mt-2">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded shadow-sm border">
      {/* Header */}
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Mentor Profile</h4>
        <p className="text-muted mb-0">
          Manage your public profile visible to students
        </p>
      </div>

      {/* Avatar + Name */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <img
          src={
            profile.avatar ||
            "https://ui-avatars.com/api/?name=Mentor&background=0D8ABC&color=fff"
          }
          alt="avatar"
          className="rounded-circle border"
          style={{ width: 90, height: 90, objectFit: "cover" }}
          onError={(e) => {
            e.target.src =
              "https://ui-avatars.com/api/?name=Mentor&background=0D8ABC&color=fff";
          }}
        />

        <div className="flex-grow-1">
          <div className="row g-2">
            <div className="col-md-6">
              <input
                className="form-control"
                placeholder="First Name"
                value={profile.firstName}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, firstName: e.target.value }))
                }
              />
            </div>
            <div className="col-md-6">
              <input
                className="form-control"
                placeholder="Last Name"
                value={profile.lastName}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, lastName: e.target.value }))
                }
              />
            </div>
          </div>

          <input
            className="form-control mt-2"
            placeholder="Avatar Image URL"
            value={profile.avatar}
            onChange={(e) =>
              setProfile((p) => ({ ...p, avatar: e.target.value }))
            }
          />
        </div>
      </div>

      {/* Bio */}
      <div className="mb-4">
        <label className="form-label fw-semibold">Bio</label>
        <textarea
          className="form-control"
          rows={3}
          placeholder="Write a short professional bio..."
          value={profile.bio}
          onChange={(e) =>
            setProfile((p) => ({ ...p, bio: e.target.value }))
          }
        />
      </div>

      {/* Expertise & Experience */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label fw-semibold">Domain / Expertise</label>
          <input
            className="form-control"
            placeholder="e.g., Web Development, AI, DSA"
            value={profile.expertise}
            onChange={(e) =>
              setProfile((p) => ({ ...p, expertise: e.target.value }))
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Years of Experience
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g., 3"
            value={profile.yearsOfExperience}
            onChange={(e) =>
              setProfile((p) => ({
                ...p,
                yearsOfExperience: e.target.value,
              }))
            }
          />
        </div>
      </div>

      {/* Qualifications */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <label className="form-label fw-semibold mb-0">
            Qualifications
          </label>
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={addQualification}
          >
            + Add
          </button>
        </div>

        {profile.qualifications.map((q, i) => (
          <div key={i} className="d-flex gap-2 mb-2">
            <input
              className="form-control"
              placeholder="Degree / Certification"
              value={q}
              onChange={(e) =>
                updateQualification(i, e.target.value)
              }
            />
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => removeQualification(i)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Availability & Pricing */}
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Availability Schedule
          </label>
          <input
            className="form-control"
            placeholder="e.g., Weekdays 6-9 PM"
            value={profile.availability}
            onChange={(e) =>
              setProfile((p) => ({
                ...p,
                availability: e.target.value,
              }))
            }
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Pricing per Session ($)
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="e.g., 25"
            value={profile.pricing}
            onChange={(e) =>
              setProfile((p) => ({
                ...p,
                pricing: e.target.value,
              }))
            }
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="text-end">
        <button
          className="btn btn-primary px-4"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Update Profile"}
        </button>
      </div>
    </div>
  );
};

export default ProfileManagement;
