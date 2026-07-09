function Events() {
  const events = [
    'Images/Events/EV0.png',
    'Images/Events/EV1.png',
    'Images/Events/EV2.png',
    'Images/Events/EV3.png',
    'Images/Events/EV4.png',
    'Images/Events/EV6.png',
  ];

  return (
    <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
      <div className="container">
        <h1 className="text-center" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Events</h1>
        <hr style={{ width: '16%', margin: '0 auto', borderBottom: 'solid 2px #000' }} />
        <div className="row pt-4 justify-content-center">
          {events.map((img, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <img src={img} alt={`Event ${index}`} className="img-fluid rounded" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Events;