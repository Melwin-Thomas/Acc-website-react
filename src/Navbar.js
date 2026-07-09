import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [dropdown, setDropdown] = useState(false);

  return (
    <nav style={{
      backgroundColor: '#4a2c2a',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
        Association of Christian Christites
      </div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
        <div style={{ position: 'relative' }}>
          <span
            style={{ color: 'white', cursor: 'pointer' }}
            onClick={() => setDropdown(!dropdown)}>
            Domains ▾
          </span>
          {dropdown && (
            <div style={{
              position: 'absolute',
              backgroundColor: 'white',
              padding: '10px',
              borderRadius: '5px',
              top: '25px',
              zIndex: 1000,
              minWidth: '200px'
            }}>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Animation</Link>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Liturgy</Link>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Outreach</Link>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Audio & Visual</Link>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Logistics & Hospitality</Link>
              <Link to="/domains" style={{ display: 'block', padding: '5px', color: '#4a2c2a', textDecoration: 'none' }}>Media & Communication</Link>
            </div>
          )}
        </div>
        <Link to="/prayers" style={{ color: 'white', textDecoration: 'none' }}>Prayers</Link>
        <Link to="/media" style={{ color: 'white', textDecoration: 'none' }}>Media</Link>
        <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact Us</Link>
      </div>
    </nav>
  );
}

export default Navbar;