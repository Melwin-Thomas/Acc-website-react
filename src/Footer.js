function Footer() {
  return (
    <footer style={{ backgroundColor: '#c9a96e', padding: '50px', borderTop: '1px solid #000' }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-3 mb-3">
            <b>Association Of Christian Christites</b>
            <p className="mt-2">
              CHRIST(Deemed to be University), Kengeri Campus, Bengaluru, 560074.
            </p>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.4602952788982!2d77.43629971030114!3d12.863339128212573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae472f365fe219%3A0xcae219b3b46324db!2sCHRIST%20(Deemed%20to%20be%20University)%20Bangalore%20Kengeri%20Campus!5e0!3m2!1sen!2sin!4v1719460544242!5m2!1sen!2sin"
              width="250" height="200"
              style={{ border: 0, boxShadow: '0px 0px 10px 1px #000' }}
              allowFullScreen="" loading="lazy">
            </iframe>
          </div>
          <div className="col-6 col-lg-2 offset-lg-1 mb-3">
            <h5><b>Quick Links</b></h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/">Home</a></li>
              <li className="mb-2"><a href="/about">About us</a></li>
              <li className="mb-2"><a href="/prayers">Prayers</a></li>
              <li className="mb-2"><a href="/media">Media</a></li>
              <li className="mb-2"><a href="/contact">Contact us</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-2 mb-3">
            <h5><b>Domains</b></h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/animation">Animation</a></li>
              <li className="mb-2"><a href="/liturgy">Liturgy</a></li>
              <li className="mb-2"><a href="/outreach">Outreach</a></li>
              <li className="mb-2"><a href="/audiovisual">Audio & Visual</a></li>
              <li className="mb-2"><a href="/logistics">Logistics & Hospitality</a></li>
              <li className="mb-2"><a href="/mediadoc">Media & Documentation</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-2 mb-3">
            <h5><b>Campuses</b></h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="https://www.instagram.com/acc_christ/">Central Campus</a></li>
              <li className="mb-2"><a href="https://www.instagram.com/acc_kengeri/">Kengeri Campus</a></li>
              <li className="mb-2"><a href="https://www.instagram.com/acc_bgr/">Bannerghatta Campus</a></li>
              <li className="mb-2"><a href="https://www.instagram.com/acc_byc/">Yeshwanthpur Campus</a></li>
              <li className="mb-2"><a href="https://www.instagram.com/acc_christ_ncr/">Delhi NCR Off Campus</a></li>
            </ul>
          </div>
          <div className="col-6 col-lg-2 mb-3">
            <h5><b>Social Media</b></h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="https://www.instagram.com/acc_kengeri/">Instagram</a></li>
              <li className="mb-2"><a href="https://chat.whatsapp.com/KoTpbOt0HZB8Uq0PbNUqrj">WhatsApp</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;