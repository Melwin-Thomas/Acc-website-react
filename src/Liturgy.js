import Navbar from './Navbar';
import Footer from './Footer';

function Liturgy() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>✝️ Liturgy</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Leading the community in worship</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Liturgy Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Liturgy domain is the spiritual heart of ACC. Our members lead the
                community in worship, prayer, and liturgical celebrations throughout the
                academic year.</p>
              <p>We organize and lead Holy Mass, Rosary, Adoration, and other prayer
                services, helping students deepen their faith and connection with God.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>✝️</div>
                <h3 style={{ fontFamily: 'serif' }}>Worship & Prayer</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Liturgy;