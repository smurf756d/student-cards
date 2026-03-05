import React, { useState } from 'react'; 
import StudentCard from './Components/StudentCard';
const App = () => {
  const students = [
    { 
      id: 1, 
      name: "Renad Naser ", 
      major: "CAP ", 
      img: "/images/renadImg.png"
    
    },
    { 
      id: 2, 
      name: "Nizar Tariq ", 
      major: "CS ", 
      img: "/images/nizarImg.png"
    },
    { 
      id: 3, 
      name: "Rama Bilal ", 
      major: "AI ", 
      img: "/images/ramaImg.png"
    
    }
  ];


  const [currentIndex, setCurrentIndex] = useState(0);

  
  const nextSlide = () => {
    setCurrentIndex((currentIndex + 1) % students.length);
  };

  const prevSlide = () => {
    setCurrentIndex((currentIndex - 1 + students.length) % students.length);
  };

  return (
    <div className="container text-center py-5">
      <h2 style={{ color: '#6f42c1' }} className="mb-4">Student Cards </h2>

      <div className="d-flex align-items-center justify-content-center">
        
        <button className="btn btn-dark mx-3" onClick={prevSlide}> ❮ </button>


        <StudentCard 
          name={students[currentIndex].name}
          major={students[currentIndex].major}
          image={students[currentIndex].img}
        />


        <button className="btn btn-dark mx-3" onClick={nextSlide}> ❯ </button>
      </div>

    
    </div>
  );
};

export default App;