function AboutUs() {
  return (
    <section style={{
      backgroundColor: '#c9a96e',
      padding: '50px'
    }}>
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
            <h1 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>About Us</h1>
            <p>The Association of Christian Christies (ACC) is a thriving community at Christ 
              (Deemed to Be University), uniting over 5,000 Christian students. We aim to spread 
              the good news, fostering fellowship and a positive campus environment. By organizing 
              events like Leadership Training programs, Discipleship Training Programme, Bible Fest, 
              Retreats, Outreach initiatives and celebrate Holy Mass, Christmas and we strive to help 
              students lead fulfilling Christian lives and make a positive impact. Additionally, ACC 
              offers various domains like Animation, Audio Visual, Media & Documentation, Liturgy, 
              and Outreach, allowing members to glorify God through their talents.
            </p>
            <a href="/about" style={{ fontStyle: 'italic' }}>Read More...</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;