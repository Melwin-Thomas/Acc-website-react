import Navbar from './Navbar';
import Footer from './Footer';

function AudioVisual() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>🎬 Audio & Visual</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Capturing moments, telling stories</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Audio & Visual Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Audio & Visual domain captures the beautiful moments of ACC's journey
                through photography, videography, and sound production.</p>
              <p>Our members are skilled in handling cameras, audio equipment, and editing
                software to produce high quality content that preserves the memories of
                our community for years to come.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>🎬</div>
                <h3 style={{ fontFamily: 'serif' }}>Lights, Camera, Faith!</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default AudioVisual;