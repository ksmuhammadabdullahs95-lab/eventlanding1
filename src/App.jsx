import React from 'react';
import Header from './components/header';
import EventDetails from './components/eventdetails';
import CallToAction from './components/calltoaction';
import Footer from './components/footer';

function App() {
  return (
    <div>
      <Header />
      <EventDetails />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;