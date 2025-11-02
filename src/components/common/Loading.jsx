import React from 'react'
import styled, { keyframes } from 'styled-components'

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  gap: 20px;
  padding: 40px 20px;
`

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`

const pulse = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
`

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid var(--color-border);
  border-top: 4px solid var(--color-primary);
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`

const LoadingDots = styled.div`
  display: flex;
  gap: 8px;

  span {
    width: 12px;
    height: 12px;
    background-color: var(--color-primary);
    border-radius: 50%;
    animation: ${pulse} 1.5s ease-in-out infinite;

    &:nth-child(1) { animation-delay: 0s; }
    &:nth-child(2) { animation-delay: 0.2s; }
    &:nth-child(3) { animation-delay: 0.4s; }
  }
`

const LoadingText = styled.p`
  color: var(--color-text-secondary);
  font-size: 16px;
  margin: 0;
`

const LoadingBar = styled.div`
  width: 200px;
  height: 4px;
  background-color: var(--color-border);
  border-radius: 2px;
  overflow: hidden;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
    animation: ${spin} 2s linear infinite;
  }
`

export const Loading = ({
  type = 'spinner',
  text = 'Loading...',
  size = 'medium',
  fullPage = false
}) => {
  const getLoadingComponent = () => {
    switch (type) {
      case 'dots':
        return (
          <LoadingDots>
            <span></span>
            <span></span>
            <span></span>
          </LoadingDots>
        )
      case 'bar':
        return <LoadingBar />
      default:
        return <LoadingSpinner />
    }
  }

  const getSize = () => {
    switch (size) {
      case 'small':
        return { minHeight: '100px', fontSize: '14px' }
      case 'large':
        return { minHeight: '400px', fontSize: '18px' }
      default:
        return { minHeight: '200px', fontSize: '16px' }
    }
  }

  const containerStyle = fullPage
    ? { ...getSize(), minHeight: '100vh' }
    : getSize()

  return (
    <LoadingContainer style={containerStyle}>
      {getLoadingComponent()}
      {text && <LoadingText>{text}</LoadingText>}
    </LoadingContainer>
  )
}

// Skeleton loading component for cards
export const SkeletonCard = styled.div`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  animation: ${pulse} 2s ease-in-out infinite;

  .skeleton-line {
    height: 16px;
    background: linear-gradient(90deg, var(--color-surface) 25%, var(--color-surface-elevated) 50%, var(--color-surface) 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: var(--radius-sm);
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
      width: 60%;
    }
  }

  .skeleton-title {
    height: 24px;
    width: 70%;
    margin-bottom: 16px;
  }

  .skeleton-image {
    height: 200px;
    background: linear-gradient(90deg, var(--color-surface) 25%, var(--color-surface-elevated) 50%, var(--color-surface) 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: var(--radius-md);
    margin-bottom: 16px;
  }

  @keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`

export const SkeletonGrid = ({ count = 6 }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
    padding: '24px 0'
  }}>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i}>
        <div className="skeleton-image" />
        <div className="skeleton-title" />
        <div className="skeleton-line" />
        <div className="skeleton-line" />
        <div className="skeleton-line" />
      </SkeletonCard>
    ))}
  </div>
)