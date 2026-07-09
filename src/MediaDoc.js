import Navbar from './Navbar';
import Footer from './Footer';

function MediaDoc() {
  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#4a2c2a', padding: '60px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>📢 Media & Communication</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Telling the ACC story</p>
      </section>
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Media & Communication Domain</h2>
              <hr style={{ borderBottom: 'solid 2px #000' }} />
              <p>The Media & Communication domain is responsible for telling the ACC story
                to the world. Through social media, newsletters, posters, and digital
                content, we communicate the mission and activities of ACC.</p>
              <p>Our members are skilled in graphic design, content writing, and social
                media management, ensuring that ACC's message reaches every corner
                of the campus and beyond.</p>
            </div>
            <div className="col-md-6 text-center">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '60px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <div style={{ fontSize: '80px' }}>📢</div>
                <h3 style={{ fontFamily: 'serif' }}>Spreading the Word</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default MediaDoc;