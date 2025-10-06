import React from 'react'
function CallToAction() {
  return (
    <button onClick={() => window.open('_blank')}
    >
      Register Now
    </button>
  );
}

export default CallToAction;