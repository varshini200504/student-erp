import { useEffect, useState } from "react";
import { getParentProfile } from "../../api/parent/profile.api";
import "./styles/parents.css"; // Import the CSS file

export default function ParentProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // TEMP hardcode
    getParentProfile(5).then((res) => {
      setProfile(res.data.data);
    });
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="parent-profile">
      <h1>My Profile</h1>

      <table>
        <tbody>
          <tr>
            <td><b>Name</b></td>
            <td>{profile.name}</td>
          </tr>
          <tr>
            <td><b>Email</b></td>
            <td>{profile.email}</td>
          </tr>
          <tr>
            <td><b>Role</b></td>
            <td>{profile.role}</td>
          </tr>
          <tr>
            <td><b>Status</b></td>
            <td>{profile.status}</td>
          </tr>
          <tr>
            <td><b>Account Created</b></td>
            <td>{new Date(profile.created_at).toLocaleDateString()}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}