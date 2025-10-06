import React from 'react'
function Speakers() {
  return (
    <div>
      <h2>Speakers</h2>
      {/* Add speaker components here */}
      <div className="speaker-list">
        {/* Example speaker */}
        <div className="speaker">
          <img src="speaker1.jpg" alt="Speaker 1" />
          <h3>John Doe</h3>
          <p>Expert in Web Development</p>
        </div>
        {/* Add more speakers here */}
      </div>
      <div className="speaker">
          <img src="speaker2.jpg" alt="Speaker 2" />
          <h3>Jane Smith</h3>
          <p>Specialist in UI/UX Design</p>
        </div>
        <div className="speaker"></div>
    </div>
  )
}

export default Speakers
