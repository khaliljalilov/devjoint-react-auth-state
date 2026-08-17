import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.href = '/dashboard';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <div className="card">
            <h2 style={{ color: '#dc2626' }}>Xəta baş verdi!</h2>
            <p>Xəta tətbiqin ç çökməsinin qarşısını aldı. Davam etmək üçün yeniləyin.</p>
            <button onClick={this.handleReset}>Səhifəni Yenilə</button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}