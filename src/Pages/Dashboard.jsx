import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../Context/UserContext";
import jsPDF from "jspdf";
import { FaDownload, FaLinkedin } from "react-icons/fa";
import html2canvas from "html2canvas";

function Dashboard() {
  const { userInput, user } = useUser();
  const navigate = useNavigate();

  if (!user) {
    navigate("/login", { replace: true });
    return null;
  }

  const handleDownload = async () => {
    const element = document.getElementById("resume-content");
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save('${userInput.name || "resume"}.pdf');
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <Button onClick={() => navigate("/home")}>← Back</Button>
        <Button onClick={handleDownload}>Download PDF</Button>
      </div>

      <div
        id="resume-content"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          backgroundColor: "#fff",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          color: "#333",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            backgroundColor: "#2C3E50",
            color: "#fff",
            padding: "30px 20px",
          }}
        >
          <h1>{userInput.name}</h1>
          <h3 style={{ borderBottom: "1px solid #fff", paddingBottom: "5px" }}>
            Contact
          </h3>
          <p>📞 {userInput.contact}</p>
          <p>📧 {userInput.email}</p>
          
          <FaLinkedin className="me-2 text-primary" />
          <a
            href={userInput.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin
          </a>
          <p>🌐 {userInput.portfolio}</p>
          <h3
            style={{
              borderBottom: "1px solid #fff",
              paddingBottom: "5px",
              marginTop: "20px",
            }}
          >
            Skills
          </h3>
          <ul style={{ paddingLeft: "20px" }}>
            {userInput.skills?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div style={{ padding: "30px" }}>
          {/* Profile */}
          <h3
            style={{
              marginTop: "25px",
              borderBottom: "2px solid #2C3E50",
              paddingBottom: "5px",
            }}
          >
            Summary
          </h3>
          <p style={{ lineHeight: "1.6" }}>{userInput.description}</p>

          {/* Experience */}
          <h3
            style={{
              marginTop: "25px",
              borderBottom: "2px solid #2C3E50",
              paddingBottom: "5px",
            }}
          >
            Experience
          </h3>
          {userInput.experiences?.map((exp, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "bold",
                }}
              >
                <span>{exp.company}</span>
                <span>{exp.year}</span>
              </div>
              <p style={{ margin: "2px 0", fontStyle: "italic" }}>{exp.role}</p>
              <ul style={{ paddingLeft: "20px" }}>
                {exp.details?.map((d, j) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* References */}
          <h3
            style={{
              marginTop: "25px",
              borderBottom: "2px solid #2C3E50",
              paddingBottom: "5px",
            }}
          >
            References
          </h3>
          <div style={{ display: "flex", gap: "50px" }}>
            {userInput.references?.map((ref, i) => (
              <div key={i}>
                <b>{ref.name}</b> – {ref.position} <br />
                📞 {ref.phone} <br />
                📧 {ref.email}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;