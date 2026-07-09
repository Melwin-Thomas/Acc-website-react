function Hero() {
  return (
    <section style={{ position: 'relative' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{ width: '100%', maxHeight: '90vh', objectFit: 'cover' }}>
          <source src="/Video/church_-_42472 (Original).mp4" type="video/mp4" />
        </video>
        <div style={{
          position: 'absolute',
          width: '100%',
          textAlign: 'center'
        }}>
          <h1 style={{
            color: 'white',
            fontSize: '80px',
            fontFamily: 'serif'
          }}>Welcome!</h1>
          <a href="/about" style={{
            color: 'white',
            border: '2px solid white',
            padding: '10px 30px',
            borderRadius: '30px',
            textDecoration: 'none'
          }}>New Here?</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;