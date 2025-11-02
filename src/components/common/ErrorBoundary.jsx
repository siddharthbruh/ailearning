import React from 'react'
import styled from 'styled-components'

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-color: var(--color-background);
`

const ErrorCard = styled.div`
  max-width: 500px;
  text-align: center;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-2xl);
  box-shadow: var(--shadow-lg);
`

const ErrorIcon = styled.div`
  font-size: 64px;
  margin-bottom: var(--spacing-lg);
  color: var(--color-error);
`

const ErrorTitle = styled.h1`
  color: var(--color-text-primary);
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-md);
`

const ErrorMessage = styled.p`
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-xl);
`

const ErrorDetails = styled.details`
  text-align: left;
  margin-bottom: var(--spacing-xl);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);

  summary {
    color: var(--color-text-secondary);
    cursor: pointer;
    padding: 8px;
    border-radius: var(--radius-sm);
    transition: background-color var(--transition-normal);

    &:hover {
      background-color: var(--color-surface-elevated);
    }
  }

  pre {
    color: var(--color-text-muted);
    font-size: 12px;
    background-color: var(--color-background);
    padding: 12px;
    border-radius: var(--radius-sm);
    overflow-x: auto;
    margin-top: 8px;
  }
`

const ErrorActions = styled.div`
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
`

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo)
    }

    // You could also log to an error reporting service here
    // logErrorToService(error, errorInfo)

    this.setState({
      error: error,
      errorInfo: errorInfo
    })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    window.location.href = '/'
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    })
  }

  render() {
    if (this.state.hasError) {
      const isDevelopment = process.env.NODE_ENV === 'development'

      return (
        <ErrorContainer>
          <ErrorCard>
            <ErrorIcon>⚠️</ErrorIcon>
            <ErrorTitle>Something went wrong</ErrorTitle>
            <ErrorMessage>
              We're sorry, but something unexpected happened.
              Our team has been notified and is working on a fix.
            </ErrorMessage>

            {isDevelopment && this.state.error && (
              <ErrorDetails>
                <summary>Error Details (Development Only)</summary>
                <pre>
                  {this.state.error && this.state.error.toString()}
                  <br />
                  <br />
                  Component Stack:
                  {this.state.errorInfo.componentStack}
                </pre>
              </ErrorDetails>
            )}

            <ErrorActions>
              <button className="btn btn-primary" onClick={this.handleReload}>
                Reload Page
              </button>
              <button className="btn btn-secondary" onClick={this.handleGoHome}>
                Go Home
              </button>
              {isDevelopment && (
                <button className="btn btn-outline" onClick={this.handleReset}>
                  Try Again
                </button>
              )}
            </ErrorActions>
          </ErrorCard>
        </ErrorContainer>
      )
    }

    return this.props.children
  }
}

export { ErrorBoundary }
export default ErrorBoundary