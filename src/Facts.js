import { useState, useEffect } from 'react';

function Facts() {
  const facts = [
    '5000+ Members',
    'Across 5 Campuses',
    '1500+ Alumni',
    'Established in 2015',
    'Where friends become family!'
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % facts.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{
      backgroundColor: '#c9a96e',
      padding: '50px',
      textAlign: 'center'
    }}>
      <h1 style={{ fontWeight: 'bold', fontFamily: 'serif' }}>Facts</h1>
      <hr style={{ width: '15%', margin: '0 auto', borderBottom: 'solid 2px #000' }} />
      <div style={{ paddingTop: '30px', paddingBottom: '30px' }}>
        <h3>{facts[current]}</h3>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
        {facts.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: current === index ? '#4a2c2a' : '#fff',
              cursor: 'pointer',
              display: 'inline-block'
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default Facts;