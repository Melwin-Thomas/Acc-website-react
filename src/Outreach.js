import Navbar from './Navbar';
import Footer from './Footer';

function Outreach() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>🌍 Outreach</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Spreading the love of Christ</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Outreach Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Outreach domain is dedicated to spreading the love of Christ beyond
                the campus walls. Our members engage in community service, evangelization,
                and social initiatives that make a real difference.</p>
              <p>Through visits to orphanages, old age homes, and underprivileged communities,
                we put our faith into action and embody the teachings of Jesus Christ.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>🌍</div>
                <h3 style={{ fontFamily: 'serif' }}>Serving the Community</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Outreach;