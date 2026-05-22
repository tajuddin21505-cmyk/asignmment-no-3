import React, { useState, useEffect } from "react";
function App() {
  const [showComponent1, setShowComponent1] = useState(false);
  const [showComponent2, setShowComponent2] = useState(false);
  const [showComponent3, setShowComponent3] = useState(false);
  useEffect(() => {
    // Show first component after 1 second
    const timer1 = setTimeout(() => {
      setShowComponent1(true);
    }, 1000);
    // Show second component after 2 seconds
    const timer2 = setTimeout(() => {
      setShowComponent2(true);
    }, 2000);
    // Show third component after 3 seconds
    const timer3 = setTimeout(() => {
      setShowComponent3(true);
    }, 3000);
    // Cleanup timers
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);
  return (
    <div style={{ padding: "20px" }}>
      <h1>useEffect Interval Example</h1>
      {showComponent1 && (
        <div style={{ background: "#f8d7da", padding: "10px", margin: "10px" }}>
          Component 1 Displayed
        </div>
      )}
      {showComponent2 && (
        <div style={{ background: "#d4edda", padding: "10px", margin: "10px" }}>
          Component 2 Displayed
        </div>
      )}
      {showComponent3 && (
        <div style={{ background: "#d1ecf1", padding: "10px", margin: "10px" }}>
          Component 3 Displayed
        </div>
      )}
    </div>
  );
}
export default App;
