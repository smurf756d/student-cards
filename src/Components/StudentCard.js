import React, { useState } from 'react';
import Counter from './counter';
const StudentCard = ({ name, major, image }) => {
  const [count, setCount] = useState(0);

  
  const handleIncrement = () => setCount(count + 1);
  const handleReset = () => setCount(0);

  return (
    <div className="card shadow border-0" style={{ width: '20rem', borderRadius: '20px', overflow: 'hidden' }}>
      <div style={{ backgroundColor: '#f8f9fa', padding: '20px' }}>
        <img src={image} className="card-img-top rounded-circle border shadow-sm" alt={name} style={{ width: '150px', height: '150px', margin: '0 auto' }} />
      </div>
      <div className="card-body">
        <h4 className="card-title font-weight-bold">{name}</h4>
        <p className="card-text text-secondary mb-4">{major}</p>
        
        <Counter 
          count={count} 
          onIncrement={handleIncrement} 
          onReset={handleReset} 
        />
      </div>
    </div>
  );
};

export default StudentCard;