import { useState } from 'react';
import './App.css';
import AuthForm from './AuthForm';

function App() {
  // isLogin state ko define kiya gaya
  const [isLogin, setIsLogin] = useState(true); // Default mode Login rakha hai

  return (
    <div className='container'>
      {/* 1. Buttons ka box (jaisa tasveer mein alag hai) */}
      <div className='form-toggle'>
        <button 
          className={isLogin ? 'active' : ''} 
          onClick={() => setIsLogin(true)} // Login mode
        >
          Login
        </button>
        <button 
          className={!isLogin ? 'active' : ''} 
          onClick={() => setIsLogin(false)} // Sign Up mode
        >
          SignUp
        </button>
      </div>

      {/* 2. Form ka bada white container */}
      <div className='form-container'>
        {/* AuthForm ko isLogin prop ke saath bheja gaya */}
        <AuthForm isLogin={isLogin} /> 
      </div>
    </div>
  );
}

export default App;