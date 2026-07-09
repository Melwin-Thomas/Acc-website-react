
import Navbar from './Navbar';
import Footer from './Footer';

function Animation() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>🎨 Animation</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Bringing stories to life</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Animation Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Animation domain of ACC is a creative hub where talented students bring
                stories and ideas to life through the art of animation. Our members use their
                God-given creativity to spread the message of Christ through visual storytelling.</p>
              <p>We create animated content for ACC events, social media, and various
                community initiatives, combining faith with artistic expression.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>🎨</div>
                <h3 style={{ fontFamily: 'serif' }}>Creative Arts for Christ</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Animation;