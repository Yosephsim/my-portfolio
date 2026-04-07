import React from 'react'
import './Contact.css'
import logo from '../../assets/logo.jpg'
import mail_icon from '../../assets/mail_icon.jpg'
import location_icon from '../../assets/location_icon.jpg'
import call_icon from '../../assets/call_icon.jpg'

const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)
    formData.append("access_key", "17b0b2db-7e27-4d93-87f2-b112a6ce4f2b")

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(Object.fromEntries(formData)),
    }).then(res => res.json())

    if (res.success) {
      alert("Message sent successfully ✅")
      event.target.reset()
    }
  }

  return (
    <div id="contact" className="contact">

      {/* TITLE */}
      <div className="contact_title">
        <h1>Get in Touch</h1>
      </div>

      <div className="contact_section">

        {/* LEFT */}
        <div className="contact_left">
          <h1>Let's Talk</h1>
          <p>
            I'm currently available for accepting new clients and partnerships.
          </p>

          <div className="contact_details">
            <div className="contact_detail">
              <img src={mail_icon} alt="email" />
              <p>yosephsim12@gmail.com</p>
            </div>

            <div className="contact_detail">
              <img src={call_icon} alt="phone" />
              <p>+251 944 253 604</p>
            </div>

            <div className="contact_detail">
              <img src={location_icon} alt="location" />
              <p>Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        {/* RIGHT (FORM) */}
        <form onSubmit={onSubmit} className="contact_right">
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Your Message</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Write your message here"
            required
          />

          <button type="submit" className="contact_submit">
            Submit Now
          </button>
        </form>

      </div>
    </div>
  )
}

export default Contact