import Navbar from './Navbar';
import Footer from './Footer';

function Prayers() {
  const prayers = [
    {
      title: "Morning Prayer",
      content: "Lord, as I begin this day, guide my steps and fill my heart with your grace. Help me to be a light to those around me and to always seek your will in everything I do. Amen."
    },
    {
      title: "Prayer Before Study",
      content: "Heavenly Father, bless my mind and heart as I study. Grant me focus, understanding, and wisdom. Help me to use the knowledge I gain to serve you and others. Amen."
    },
    {
      title: "Prayer for the Community",
      content: "Lord Jesus, bless our ACC community. Unite us in love and faith. Help us to support one another, grow together in your Word, and be a positive presence on our campus. Amen."
    },
    {
      title: "Evening Prayer",
      content: "Gracious God, thank you for the gift of this day. Forgive me for my shortcomings and fill me with your peace as I rest. Watch over me and all those I love through the night. Amen."
    },
    {
      title: "Prayer for Strength",
      content: "Lord, when I am weak, you are strong. Give me the strength to face today's challenges with courage and faith. Remind me that with you, all things are possible. Amen."
    },
    {
      title: "Prayer of Thanksgiving",
      content: "Thank you Lord for the countless blessings in my life — for family, friends, health, and the opportunity to learn. Help me never to take your gifts for granted. Amen."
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
        <h1 style={{ color: 'white', fontFamily: 'serif', fontSize: '50px' }}>Prayers</h1>
        <p style={{ color: '#c9a96e', fontSize: '18px' }}>
          "The grace of our Lord Jesus Christ be with you." — 1 Thessalonica 5:28
        </p>
      </section>

      {/* Service Timings Reminder */}
      <section style={{ backgroundColor: '#b8935a', padding: '30px', textAlign: 'center' }}>
        <div className="container">
          <h4 style={{ fontWeight: 'bold' }}>
            📍 Daily Mass: 7:30 am at PU Chapel &nbsp;|&nbsp;
            🙏 Rosary: 7:00 pm at St. Kuriakose Elias Chapel
          </h4>
        </div>
      </section>

      {/* Prayers Section */}
      <section style={{ backgroundColor: '#c9a96e', padding: '50px' }}>
        <div className="container">
          <h2 className="text-center mb-4" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
            Daily Prayers
          </h2>
          <div className="row">
            {prayers.map((prayer, index) => (
              <div className="col-md-6 mb-4" key={index}>
                <div style={{
                  backgroundColor: '#4a2c2a',
                  padding: '30px',
                  borderRadius: '10px',
                  color: 'white',
                  height: '100%'
                }}>
                  <h4 style={{ fontFamily: 'serif' }}>🙏 {prayer.title}</h4>
                  <hr style={{ borderColor: '#c9a96e' }} />
                  <p style={{ fontStyle: 'italic' }}>{prayer.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Prayers;