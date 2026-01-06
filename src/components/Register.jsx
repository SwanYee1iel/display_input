import { useState } from "react";

export default function Register() {
  // choices must be arrays (JSON objects)
  const genders = [
    { id: "male", label: "Male", value: "Male" },
    { id: "female", label: "Female", value: "Female" },
    { id: "others", label: "Others", value: "Others" },
  ];

  const hobbiesList = [
    { id: "music", label: "Music", value: "Music" },
    { id: "movies", label: "Movies", value: "Movies" },
    { id: "plastic", label: "Plastic Model", value: "Plastic Model" },
  ];

  const roles = [
    { id: "staff", label: "General staff", value: "General staff" },
    { id: "dev", label: "Developer", value: "Developer" },
    { id: "sa", label: "System Analyst", value: "System Analyst" },
  ];

  // states
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]); // checkbox array
  const [role, setRole] = useState("");

  // checkbox toggle
  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) => prev.filter((item) => item !== targetValue));
    } else {
      setHobbies((prev) => [...prev, targetValue]);
    }
  }

  return (
    <div style={{ maxWidth: 750, margin: "24px auto", padding: 16 }}>
      <h1>Registration Form</h1>

      <form
        onSubmit={(e) => e.preventDefault()}
        style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}
      >
        <div style={{ marginBottom: 12 }}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: 10 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Firstname</label>
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            style={{ width: "100%", padding: 10 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Lastname</label>
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            style={{ width: "100%", padding: 10 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <p>Gender</p>
          {genders.map((g) => (
            <label key={g.id} style={{ marginRight: 16 }}>
              <input
                type="radio"
                name="gender"
                value={g.value}
                checked={gender === g.value}
                onChange={(e) => setGender(e.target.value)}
              />{" "}
              {g.label}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: 12 }}>
          <p>Hobbies</p>
          {hobbiesList.map((h) => (
            <label key={h.id} style={{ marginRight: 16 }}>
              <input
                type="checkbox"
                value={h.value}
                checked={hobbies.includes(h.value)}
                onChange={onHobbiesToggle}
              />{" "}
              {h.label}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Apply Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ width: "100%", padding: 10 }}
          >
            <option value="">-- Select Role --</option>
            {roles.map((r) => (
              <option key={r.id} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </form>

      {/* live reflection area */}
      <div style={{ marginTop: 16, border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
        <h2>Live Output</h2>
        <p><b>Username:</b> {username || "-"}</p>
        <p><b>Firstname:</b> {firstname || "-"}</p>
        <p><b>Lastname:</b> {lastname || "-"}</p>
        <p><b>Gender:</b> {gender || "-"}</p>
        <p><b>Hobbies:</b> {hobbies.length ? hobbies.join(", ") : "-"}</p>
        <p><b>Role:</b> {role || "-"}</p>
      </div>
    </div>
  );
}
