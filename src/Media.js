import Navbar from './Navbar';
import Footer from './Footer';

function Media() {
  const events = [
    'Images/Events/EV0.png',
    'Images/Events/EV1.png',
    'Images/Events/EV2.png',
    'Images/Events/EV3.png',
    'Images/Events/EV4.png',
    'Images/Events/EV6.png',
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
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>Media</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>Moments captured, memories cherished</p>
      </section>

      {/* Events Gallery */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <h2 className="text-center mb-4" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
            Event Gallery
          </h2>
          <hr style={{ width: '20%', margin: '0 auto 40px', borderBottom: 'solid 2px #000' }} />
          <div className="row">
            {events.map((img, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <img
                  src={img}
                  alt={`Event ${index}`}
                  className="img-fluid"
                  style={{
                    borderRadius: '10px',
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover',
                    boxShadow: '0px 4px 10px rgba(0,0,0,0.3)'
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Links */}
      <section style={{ backgroundColor: '#b8935a', padding: '40px', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Follow Us</h2>
          <p>Stay updated with our latest events and activities!</p>
            <a>
            href="https://www.instagram.com/acc_kengeri/"
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: '#4a2c2a',
              color: 'white',
              padding: '10px 30px',
              borderRadius: '5px',
              textDecoration: 'none',
              marginRight: '10px'
            }}
            📸 Instagram
          </a>
          <a>
            href="https://chat.whatsapp.com/KoTpbOt0HZB8Uq0PbNUqrj"
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: '#4a2c2a',
              color: 'white',
              padding: '10px 30px',
              borderRadius: '5px',
              textDecoration: 'none'
            }}
            💬 WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
    
  );
}


export default Media;