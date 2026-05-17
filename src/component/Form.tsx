import React, { useState } from "react";
import "../App.css";
import profile from "../assets/profile.png";
import mail from "../assets/message-stroke.png";
import phone from "../assets/phone.png";
import location from "../assets/location.png";
import MailSolid from "../assets/messageblack.png";
import { useNavigate } from "react-router-dom";

const contact = [
  { name: "phone", contact: "+234 980 235 56" },
  { name: "emaill", contact: "willy@me.com" },
  { name: "country", contact: "+234 980 235 56" },
];

const getIconForContact = (name: string) => {
  const iconMap: { [key: string]: string } = {
    phone,
    emaill: MailSolid,
    country: location,
  };
  return iconMap[name] || phone;
};

const Form: React.FC = () => {
  const [user, setUser] = useState({ name: "", email: "", comment: "" });
  const [activeSection, setActiveSection] = useState<string>("phone");
  const [activeField, setActiveField] = useState<string>("");
  const navigate = useNavigate();

  const isFormInvalid =
    !user.name.trim() || !user.email.trim() || !user.comment.trim();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isFormInvalid) return;
    navigate("/success", { state: user });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="form-container">
      <div className="contact-section">
        <div className="text-only">
          <h1>Get a Quote</h1>
          <p>
            Fill up the form and our team will get back to you within 24 hours.
          </p>
        </div>

        {contact.map((item) => (
          <div
            key={item.name}
            className={`iconText ${activeSection === item.name ? "active" : ""}`}
            onClick={() => setActiveSection(item.name)}
          >
            <div className="icon-circle">
              <img src={getIconForContact(item.name)} alt={item.name} />
            </div>
            <span>{item.contact}</span>
          </div>
        ))}
      </div>

      <div className="form-section">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <span>Name</span>
            <div className="input-wrapper">
              <img src={profile} alt="profile" />
              <input
                type="text"
                name="name"
                className={activeField === "name" ? "field-active" : ""}
                value={user.name}
                onChange={handleChange}
                onFocus={() => setActiveField("name")}
                onBlur={() => setActiveField("")}
                placeholder="Your Name"
              />
            </div>
          </div>

          <div className="form-group">
            <span>Mail</span>
            <div className="input-wrapper">
              <img src={mail} alt="mail" />
              <input
                type="email"
                name="email"
                className={activeField === "email" ? "field-active" : ""}
                value={user.email}
                onChange={handleChange}
                onFocus={() => setActiveField("email")}
                onBlur={() => setActiveField("")}
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div className="form-group">
            <span>Message</span>
            <textarea
              name="comment"
              className={activeField === "comment" ? "field-active" : ""}
              value={user.comment}
              onChange={handleChange}
              onFocus={() => setActiveField("comment")}
              onBlur={() => setActiveField("")}
              placeholder="How can we help?"
              rows={5}
            />
          </div>

          <button
            type="submit"
            className="custom-button"
            disabled={isFormInvalid}
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
