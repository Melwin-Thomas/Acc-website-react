import Navbar from './Navbar';
import Footer from './Footer';

function About() {
  const teamMembers = [
    { name: 'Williams Palathingal', role: 'Engineering Head', img: 'Images/Team/williams.jpg' },
    { name: 'Alex OS', role: 'Engineering Head', img: 'Images/Team/alex.jpg' },
    { name: 'Dona Milton', role: 'Architecture Head', img: 'Images/Team/dona.jpg' },
    { name: 'Karishma Devasia', role: 'Architecture Head', img: 'Images/Team/karishma.jpg' },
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
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>About Us</h1>
      </section>

      {/* About Content */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-3">
              <img
                src="/Images/Jesus_Laugh.jpg"
                alt="About ACC"
                className="img-fluid"
                style={{ borderRadius: '10px' }}
              />
            </div>
            <div className="col-md-9">
              <h2 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Who We Are</h2>
              <p>The Association of Christian Christies (ACC) is a thriving community at Christ
                (Deemed to Be University), uniting over 5,000 Christian students. We aim to spread
                the good news, fostering fellowship and a positive campus environment.</p>
              <p>By organizing events like Leadership Training programs, Discipleship Training
                Programme, Bible Fest, Retreats, Outreach initiatives and celebrate Holy Mass,
                Christmas and we strive to help students lead fulfilling Christian lives and make
                a positive impact.</p>
              <p>Additionally, ACC offers various domains like Animation, Audio Visual, Media &
                Documentation, Liturgy, and Outreach, allowing members to glorify God through
                their talents.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section style={{ backgroundColor: '#b8935a', padding: '50px' }}>
        <div className="container">
          <div className="row text-center">
            <div className="col-md-6 mb-4">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '40px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <h2 style={{ fontFamily: 'serif' }}>Our Vision</h2>
                <hr style={{ borderColor: 'white' }} />
                <p>To be a beacon of Christ's love on campus, uniting Christian students
                  in faith, fellowship, and service.</p>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div style={{
                backgroundColor: '#4a2c2a',
                padding: '40px',
                borderRadius: '10px',
                color: 'white'
              }}>
                <h2 style={{ fontFamily: 'serif' }}>Our Mission</h2>
                <hr style={{ borderColor: 'white' }} />
                <p>To spread the Good News, foster fellowship, and help students lead
                  fulfilling Christian lives through events, prayer, and community service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Heads */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <h1 className="text-center" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
            Department Heads
          </h1>
          <hr style={{ width: '20%', margin: '0 auto', borderBottom: 'solid 2px #000' }} />
          <div className="row pt-4 justify-content-center">
            {teamMembers.map((member, index) => (
              <div className="col-md-3 text-center mb-4" key={index}>
                <img
                  src={member.img}
                  alt={member.name}
                  className="img-fluid"
                  style={{
                    borderRadius: '10px',
                    width: '200px',
                    height: '200px',
                    objectFit: 'cover'
                  }}
                />
                <h5 className="mt-3" style={{ fontWeight: 'bold' }}>{member.name}</h5>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;