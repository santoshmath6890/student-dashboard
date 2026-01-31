import React, { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../firebase";


export default function ApplyForAdmission() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    guardianName: "",
    address: "",
    email: "",
    phone: "",
    mobile: "",
    dob: "",
    gender: "",
    qualification: "",
    occupation: "",
    collegeName: "",
    courseApplied: "",
    identityProof: [],
    identityNumber: "",
    declaration: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        identityProof: checked
          ? [...prev.identityProof, value]
          : prev.identityProof.filter((v) => v !== value)
      }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.declaration !== "AGREE") {
      alert("Please agree to the declaration before submitting.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "applications"), {
        studentId: auth.currentUser.uid,
        ...form,
        status: "SUBMITTED",
        createdAt: new Date().toISOString()
      });
      setSuccess(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div>
        <h2 style={{ color: "green" }}>
          Application Submitted Successfully
        </h2>
        <p>Please wait for Admin & Superadmin approval.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>

      <Section title="Personal Details" />

      <FormRow label="Full Name" required>
        <input name="fullName" value={form.fullName} onChange={handleChange} />
      </FormRow>

      <FormRow label="Father / Guardian Name" required>
        <input name="guardianName" value={form.guardianName} onChange={handleChange} />
      </FormRow>

      <FormRow label="Residential Address" required>
        <textarea name="address" rows="3" value={form.address} onChange={handleChange} />
      </FormRow>

      <FormRow label="Email" required>
        <input type="email" name="email" value={form.email} onChange={handleChange} />
      </FormRow>

      <FormRow label="Phone">
        <input name="phone" value={form.phone} onChange={handleChange} />
      </FormRow>

      <FormRow label="Mobile" required>
        <input name="mobile" value={form.mobile} onChange={handleChange} />
      </FormRow>

      <FormRow label="Date of Birth" required>
        <input type="date" name="dob" value={form.dob} onChange={handleChange} />
      </FormRow>

      <FormRow label="Gender" required>
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </FormRow>

      <Section title="Education Details" />

      <FormRow label="Education Qualification" required>
        <input name="qualification" value={form.qualification} onChange={handleChange} />
      </FormRow>

      <FormRow label="Present Occupation / Company Name">
        <input name="occupation" value={form.occupation} onChange={handleChange} />
      </FormRow>

      <FormRow label="If Student, Name of the College">
        <input name="collegeName" value={form.collegeName} onChange={handleChange} />
      </FormRow>

      <FormRow label="Course Applied" required>
        <input name="courseApplied" value={form.courseApplied} onChange={handleChange} />
      </FormRow>

      <Section title="Identity & Declaration" />

      <FormRow label="Identity Proof" required>
        <div style={{ display: "flex", gap: "16px" }}>
          {["Aadhar Card", "Voter ID", "Driving License", "Passport", "Others"].map((item) => (
            <label key={item}>
              <input
                type="checkbox"
                value={item}
                checked={form.identityProof.includes(item)}
                onChange={handleChange}
              />{" "}
              {item}
            </label>
          ))}
        </div>
      </FormRow>

      <FormRow label="Identity Proof Number" required>
        <input
          name="identityNumber"
          value={form.identityNumber}
          maxLength={20}
          onChange={handleChange}
        />
      </FormRow>

      <FormRow label="Declaration" required>
        <div>
          <p style={{ marginBottom: "8px" }}>
            I acknowledge the fees and course details explained by the counselor
            and agree that the fees paid are non-refundable and non-transferable.
          </p>
          <label>
            <input type="radio" name="declaration" value="AGREE" onChange={handleChange} /> I Agree
          </label>
          &nbsp;&nbsp;&nbsp;
          <label>
            <input type="radio" name="declaration" value="DISAGREE" onChange={handleChange} /> I Disagree
          </label>
        </div>
      </FormRow>

      {/* ACTION BUTTONS */}
      <div style={{ marginTop: "32px", marginLeft: "260px" }}>
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          style={{ marginLeft: "12px" }}
        >
          Download PDF
        </button>
      </div>

      {/* PRINT STYLES */}
      <style>
        {`
          @media print {
            button {
              display: none;
            }
            input, textarea, select {
              border: none;
              outline: none;
            }
            body {
              font-size: 12px;
            }
          }
        `}
      </style>

    </form>
  );
}

/* ================= COMPONENTS ================= */

function Section({ title }) {
  return (
    <div
      style={{
        fontWeight: "bold",
        fontSize: "16px",
        marginTop: "32px",
        marginBottom: "16px",
        borderBottom: "2px solid #ccc",
        paddingBottom: "4px"
      }}
    >
      {title}
    </div>
  );
}

function FormRow({ label, children, required = false }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        columnGap: "32px",   // ~2 tab horizontal spacing
        marginBottom: "24px" // ~2 tab vertical spacing
      }}
    >
      <label style={{ fontWeight: "bold" }}>
        {label}
        {required && <span style={{ color: "red" }}> *</span>}
      </label>
      {children}
    </div>
  );
}
