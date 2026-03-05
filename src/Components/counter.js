import React from 'react';

const Counter = ({ count, onIncrement, onReset }) => {
  const purpleStyle = { backgroundColor: '#6f42c1', color: 'white' };

  return (
    <div className="mt-2">
      <div className="h4 mb-3" style={{ color: '#6f42c1' }}>
        Total: <span className="badge border" style={purpleStyle}>{count}</span>
      </div>
      
      <div className="d-flex justify-content-around">
        <button className="btn btn-sm px-4" style={purpleStyle} onClick={onIncrement}>
           +
        </button>
        
        <button className="btn btn-outline-danger btn-sm px-4" onClick={onReset}>
           ↺
        </button>
      </div>
    </div>
  );
};

export default Counter;