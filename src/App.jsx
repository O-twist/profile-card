import React from 'react';
import ProfileCard from './ProfileCard.jsx';
import './App.css';

function App() {
  return (
    <div className="App">
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', padding: '20px' }}>
        
        
        <ProfileCard
          image="/images/person1.jpeg"
          name="Ronaldo Olivier" 
          title="Lead Software Engineer"
          bio="Specializing in front-end development with React and modern web technologies."
        />

        
        <ProfileCard
          image="/images/person2.jpeg" 
          name="John Smith"
          title="UI/UX Designer"
          bio="Creative designer focused on building intuitive and beautiful user experiences."
        />
        
      </div>
    </div>
  );
}

export default App;