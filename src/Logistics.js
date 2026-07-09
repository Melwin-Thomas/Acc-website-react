import Navbar from './Navbar';
import Footer from './Footer';

function Logistics() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>🤝 Logistics & Hospitality</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Ensuring every event runs smoothly</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Logistics & Hospitality Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Logistics & Hospitality domain is the backbone of every ACC event.
                Our members work tirelessly behind the scenes to ensure that every
                gathering runs smoothly and every guest feels welcomed.</p>
              <p>From event planning and setup to crowd management and hospitality,
                our team serves with dedication and a spirit of Christian love.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>🤝</div>
                <h3 style={{ fontFamily: 'serif' }}>Serving with Love</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Logistics;