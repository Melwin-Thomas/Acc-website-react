import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Navbar />

      {/* Hero Banner */}
      <section style={{
        backgroundColor: '#4a2c2a',
        padding: '60px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>Contact Us</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>We'd love to hear from you!</p>
      </section>

      {/* Contact Section */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row">

            {/* Contact Info */}
            <div className="col-md-5 mb-4">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Get In Touch</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>📍 CHRIST (Deemed to be University),<br />
                Kengeri Campus, Bengaluru, 560074.</p>
              <p>📸 Instagram: <a href="https://www.instagram.com/acc_kengeri/" target="_blank" rel="noreferrer">@acc_kengeri</a></p>
              <p>💬 WhatsApp: <a href="https://chat.whatsapp.com/KoTpbOt0HZB8Uq0PbNUqrj" target="_blank" rel="noreferrer">Join our group</a></p>
              <div className="mt-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.4602952788982!2d77.43629971030114!3d12.863339128212573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae472f365fe219%3A0xcae219b3b46324db!2sCHRIST%20(Deemed%20to%20be%20University)%20Bangalore%20Kengeri%20Campus!5e0!3m2!1sen!2sin!4v1719460544242!5m2!1sen!2sin"
                  width="100%" height="250"
                  style={{ border: 0, borderRadius: '10px', boxShadow: '0px 0px 10px 1px #000' }}
                  allowFullScreen="" loading="lazy">
                </iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-md-7 mb-4">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Send a Message</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              {submitted ? (
                <div style={{
                  backgroundColor: '#4a2c2a',
                  color: 'white',
                  padding: '30px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <h3>Thank you, {formData.name}! 🙏</h3>
                  <p>Your message has been received. We'll get back to you soon!</p>
                </div>
              ) : (
                <div>
                  <div className="mb-3">
                    <label style={{ fontWeight: 'bold' }}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control mt-1"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      style={{ backgroundColor: '#e8c99a', border: 'none' }}
                    />
                  </div>
                  <div className="mb-3">
                    <label style={{ fontWeight: 'bold' }}>Your Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control mt-1"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{ backgroundColor: '#e8c99a', border: 'none' }}
                    />
                  </div>
                  <div className="mb-3">
                    <label style={{ fontWeight: 'bold' }}>Message</label>
                    <textarea
                      name="message"
                      className="form-control mt-1"
                      rows="5"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      style={{ backgroundColor: '#e8c99a', border: 'none' }}
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    style={{
                      backgroundColor: '#4a2c2a',
                      color: 'white',
                      padding: '10px 30px',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}>
                    Send Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;