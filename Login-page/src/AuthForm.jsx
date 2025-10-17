import React from 'react';

// isLogin prop ko receive kar raha hai
const AuthForm = ({ isLogin }) => {
  const heading = isLogin ? 'Login to your Account' : 'Create a New Account';
  const buttonText = isLogin ? 'Log In' : 'Sign Up';

  return (
    // 'form' CSS class yahan apply ho rahi hai
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <h2>{heading}</h2>
      
      {/* Email Field dono forms mein zaroori hai */}
      <input type="email" placeholder="Email Address" required />
      
      {/* Password Field dono forms mein zaroori hai */}
      <input type="password" placeholder="Password" required />

      {/* Agar Sign Up mode hai to Confirm Password field dikhao */}
      {!isLogin && (
        <input type="password" placeholder="Confirm Password" required />
      )}
      
      {/* Agar Login mode hai to Forgot Password link dikhao */}
      {isLogin && (
        <a href="#">Forgot Password?</a>
      )}

      <button type="submit">{buttonText}</button>
      
      {/* Neeche ka 'switch' text */}
      <p>
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <a href="#" onClick={(e) => e.preventDefault()}>
          {isLogin ? 'Sign Up' : 'Log In'}
        </a>
      </p>
    </form>
  );
};

export default AuthForm;