import { useEffect, useState } from "react";
import { getStudentProfile } from "../../api/student/profile.api";

export default function StudentProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // TEMP student id (later from token)
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await getStudentProfile(5);
    setProfile(res.data.data);
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h1>My Profile</h1>

      <table className="students-table">
        <tbody>
          <tr>
            <td><b>Admission No</b></td>
            <td>{profile.admission_no}</td>
          </tr>
          <tr>
            <td><b>Roll No</b></td>
            <td>{profile.roll_no}</td>
          </tr>
          <tr>
            <td><b>Class</b></td>
            <td>{profile.class_name} - {profile.section}</td>
          </tr>
          <tr>
            <td><b>Email</b></td>
            <td>{profile.email}</td>
          </tr>
          <tr>
            <td><b>Date of Birth</b></td>
            <td>{profile.dob}</td>
          </tr>
          <tr>
            <td><b>Status</b></td>
            <td>{profile.status}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
