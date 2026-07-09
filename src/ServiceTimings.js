function ServiceTimings() {
  return (
    <section style={{
      backgroundColor: '#c9a96e',
      padding: '50px'
    }}>
      <div className="container">
        <h1 className="text-center" style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
          Service Timings
        </h1>
        <hr style={{ width: '35%', margin: '0 auto', borderBottom: 'solid 2px #000' }} />
        <div className="row text-center pt-4">
          <div className="col-md-4 pt-4">
            <h2>Sunday Mass</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">8:00 am <br /> at St. Kuriakose Elias Chapel</p>
          </div>
          <div className="col-md-4 pt-4">
            <h2>First Friday Mass</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">12:00 pm <br /> at St. Kuriakose Elias Chapel</p>
          </div>
          <div className="col-md-4 pt-4">
            <h2>Daily Mass</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">7:30 am <br /> at PU Chapel</p>
          </div>
          <div className="col-md-4 pt-4">
            <h2>Rosary</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">7:00 pm <br /> at St. Kuriakose Elias Chapel</p>
          </div>
          <div className="col-md-4 pt-4">
            <h2>Adoration</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">8:00 pm <br /> at St. Kuriakose Elias Chapel <br /> (Only on First Friday)</p>
          </div>
          <div className="col-md-4 pt-4">
            <h2>Confessions</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">Everyday before Daily Mass <br /> & <br /> Once every month</p>
          </div>
          <div className="col-md-4 pt-4 offset-md-4">
            <h2>Way of The Cross</h2>
            <hr style={{ width: '80%', margin: '0 auto' }} />
            <p className="pt-3">(During Lent Season) <br /> Every Friday before Rosary <br /> & <br /> Every Sunday after Holy Mass</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceTimings;