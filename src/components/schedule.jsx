import React from 'react'
function Schedule() {
  return (
    <div>
      <h2>Event Schedule</h2>
      <p>Check back soon for the detailed schedule of events.</p>
      {/* Add more schedule details here */}
      <div className="schedule-details">
        <h3>Day 1: Introduction to Web Development</h3>
        <ul>
          <li>9:00 AM - Registration and Welcome</li>
          <li>10:00 AM - Keynote Speech</li>
          <li>11:00 AM - Workshop Session</li>
          <li>1:00 PM - Lunch Break</li>
          <li>2:00 PM - Hands-on Coding</li>
          <li>4:00 PM - Q&A Session</li>
        </ul>
      </div>
      
    </div>
  );
}

export default Schedule;