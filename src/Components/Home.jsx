import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import NavbarSection from "../Pages/Navbar";
import { useUser } from "../Context/UserContext";

function Home() {
  const navigate = useNavigate();
  const { user, setUserData } = useUser();

  const [name, setName] = useState(user?.name || "");
  const [contact, setContact] = useState("");
  const [experience, setExperience] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState([]);
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [errors, setErrors] = useState({});

  const skillOptions = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "CSS",
    "HTML",
  ];

  const toggleSkill = (skill) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!contact.trim()) newErrors.contact = "contact is required";
    if (!experience.trim()) newErrors.experience = "Experience is required";
    if (!company.trim()) newErrors.company = "Company is required";
    if (!description.trim()) newErrors.description = "Description is required";
    if (skills.length === 0) newErrors.skills = "Select at least one skill";
    if (!dob) newErrors.dob = "Date of birth is required";
    if (!email.trim()) newErrors.email = "Email is required";
    if (!linkedin.trim()) newErrors.linkedin = "LinkedIn URL is required";
    if (!portfolio.trim()) newErrors.portfolio = "Portfolio URL is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBuildResume = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const userInput = {
      name,
      contact,
      experience,
      company,
      description,
      skills,
      dob,
      email,
      linkedin,
      portfolio,
    };
    setUserData(userInput);
    // navigate -> this is a programmatic navigation (PUSH), NavigationGuard will update lastPath properly
    navigate("/dashboard");
  };

  return (
    <>
      <NavbarSection />
      <div
        style={{
          maxWidth: 700,
          margin: "80px auto",
          backgroundColor: "#f8f9fa",
          padding: 30,
          borderRadius: 8,
        }}
      >
        <h2 className="mb-4 text-center">
          Welcome {user?.name || "User"}, Build Your Resume
        </h2>

        <Form noValidate onSubmit={handleBuildResume}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contact</Form.Label>
            <Form.Control
              type="tell"
              // name="phone"
              placeholder="9876543210"
              value={contact}
              maxLength={10}
              onChange={(e) => setContact(e.target.value)}
              isInvalid={!!errors.contact}
            />
            <Form.Control.Feedback type="invalid">
              {errors.contact}
            </Form.Control.Feedback>
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Experience</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g., 2 years"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              isInvalid={!!errors.experience}
            />
            <Form.Control.Feedback type="invalid">
              {errors.experience}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Company</Form.Label>
            <Form.Control
              type="text"
              placeholder="Company name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              isInvalid={!!errors.company}
            />
            <Form.Control.Feedback type="invalid">
              {errors.company}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Brief description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              isInvalid={!!errors.description}
            />
            <Form.Control.Feedback type="invalid">
              {errors.description}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Skills</Form.Label>
            <div>
              {skillOptions.map((skill) => (
                <Form.Check
                  inline
                  key={skill}
                  label={skill}
                  type="checkbox"
                  checked={skills.includes(skill)}
                  onChange={() => toggleSkill(skill)}
                />
              ))}
            </div>
            <Form.Control.Feedback
              style={{ display: errors.skills ? "block" : "none" }}
              type="invalid"
            >
              {errors.skills}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date of Birth</Form.Label>
            <Form.Control
              type="date"
              value={dob}
              min="1900-01-01"
              onChange={(e) => setDob(e.target.value)}
              isInvalid={!!errors.dob}
            />
            <Form.Control.Feedback type="invalid">
              {errors.dob}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>LinkedIn URL</Form.Label>
            <Form.Control
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              isInvalid={!!errors.linkedin}
            />
           
            <Form.Control.Feedback type="invalid">
              {errors.linkedin}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Portfolio URL</Form.Label>
            <Form.Control
              type="url"
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
              isInvalid={!!errors.portfolio}
            />
            <Form.Control.Feedback type="invalid">
              {errors.portfolio}
            </Form.Control.Feedback>
          </Form.Group>

          <Button variant="primary" type="submit" style={{ width: "100%" }}>
            Build Resume
          </Button>
        </Form>
      </div>
    </>
  );
}

export default Home;
