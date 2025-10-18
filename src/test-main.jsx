import ReactDOM from "react-dom/client";

// Simple test component
const TestApp = () => (
  <div style={{ 
    padding: '20px', 
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  }}>
    <h1 style={{ color: '#25D366' }}>WhatsApp Business - Loading Test</h1>
    <p>If you can see this, the basic React setup is working!</p>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<TestApp />);