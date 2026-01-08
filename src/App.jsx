import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';

function App() { 
  return (
    <div className="flex overflow-hidden flex-col p-6 bg-green-50">
      <div className='mx-3 my-3'>
        <Header />
      </div>
      <MainContent />
    </div>
  );
}

export default App;