import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const SubscriptionContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`

const Title = styled(motion.h1)`
  font-size: 42px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: 24px;
`

const Subtitle = styled(motion.p)`
  font-size: 20px;
  color: var(--color-text-secondary);
  text-align: center;
  max-width: 600px;
  margin: 0 auto 60px;
`

export const Subscription = () => {
  return (
    <SubscriptionContainer>
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Premium Subscription
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Unlock unlimited access to exclusive templates and premium features
        </Subtitle>

        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '48px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>👑</div>
          <h2 style={{ fontSize: '28px', color: 'var(--color-primary)', marginBottom: '16px' }}>
            Coming Soon
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
            Our premium subscription service is currently in development.
            Sign up for our newsletter to be notified when it launches!
          </p>
          <button className="btn btn-primary">
            Notify Me When Available
          </button>
        </div>
      </Container>
    </SubscriptionContainer>
  )
}