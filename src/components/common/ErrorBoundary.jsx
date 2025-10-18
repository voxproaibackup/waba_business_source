import React from 'react';
import { Result, Button } from 'antd';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      // Fallback UI when error occurs
      return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <Result
            status="error"
            title="Something went wrong"
            subTitle="An unexpected error occurred. Please try refreshing the page or contact support if the problem persists."
            extra={[
              <Button type="primary" onClick={this.handleRetry} key="retry">
                Try Again
              </Button>,
              <Button onClick={() => window.location.reload()} key="refresh">
                Refresh Page
              </Button>
            ]}
          />

          {/* Show error details in development mode */}
          {import.meta.env.DEV && this.state.error && (
            <details style={{
              marginTop: '20px',
              textAlign: 'left',
              backgroundColor: '#f5f5f5',
              padding: '10px',
              borderRadius: '4px',
              maxWidth: '800px',
              margin: '20px auto 0'
            }}>
              <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
                Error Details (Development Mode)
              </summary>
              <div style={{ marginTop: '10px' }}>
                <strong>Error:</strong> {this.state.error.toString()}
                <br />
                <strong>Stack Trace:</strong>
                <pre style={{
                  whiteSpace: 'pre-wrap',
                  fontSize: '12px',
                  backgroundColor: '#fff',
                  padding: '10px',
                  marginTop: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}>
                  {this.state.errorInfo.componentStack}
                </pre>
              </div>
            </details>
          )}
        </div>
      );
    }

    // If no error, render children components normally
    return this.props.children;
  }
}

export default ErrorBoundary;