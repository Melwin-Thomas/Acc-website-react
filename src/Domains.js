import Navbar from './Navbar';
import Footer from './Footer';
import { Link } from 'react-router-dom';

function Domains() {
  const domains = [
    {
      name: 'Animation',
      path: '/animation',
      description: 'Bringing stories to life through creative animation and visual arts.',
      icon: '🎨'
    },
    {
      name: 'Liturgy',
      path: '/liturgy',
      description: 'Leading the community in worship, prayer, and liturgical celebrations.',
      icon: '✝️'
    },
    {
      name: 'Outreach',
      path: '/outreach',
      description: 'Spreading the love of Christ through community service and evangelization.',
      icon: '🌍'
    },
    {
      name: 'Audio & Visual',
      path: '/audiovisual',
      description: 'Capturing and presenting moments through photography and videography.',
      icon: '🎬'
    },
    {
      name: 'Logistics & Hospitality',
      path: '/logistics',
      description: 'Ensuring smooth operations and warm hospitality at all ACC events.',
      icon: '🤝'
    },
    {
      name: 'Media & Communication',
      path: '/mediadoc',
      description: 'Communicating the ACC story through writing, design, and social media.',
      icon: '📢'
    }
  ];

  return (
    <div>
      <Navbar />

      {/* Hero Banner */}
      <section style={{
        backgroundColor: '#4a2c2a',
        padding: '60px',
        textAlign: 'center'
      }}>
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>Our Domains</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>
          Glorifying God through our talents
        </p>
      </section>

      {/* Domains Grid */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row">
            {domains.map((domain, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <Link to={domain.path} style={{ textDecoration: 'none' }}>
                  <div style={{
                    backgroundColor: '#4a2c2a',
                    padding: '40px',
                    borderRadius: '10px',
                    textAlign: 'center',
                    color: 'white',
                    height: '100%',
                    transition: 'transform 0.2s',
                    cursor: 'pointer'
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <div style={{ fontSize: '40px' }}>{domain.icon}</div>
                    <h4 style={{ fontFamily: 'serif', marginTop: '15px' }}>{domain.name}</h4>
                    <hr style={{ borderColor: '#c9a96e' }} />
                    <p style={{ fontSize: '14px' }}>{domain.description}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Domains;