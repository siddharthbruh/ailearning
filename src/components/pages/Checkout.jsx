import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const CheckoutContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
`

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const Title = styled(motion.h1)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: 32px;
`

export const Checkout = () => {
  return (
    <CheckoutContainer>
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Checkout
        </Title>

        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '48px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>💳</div>
          <h3 style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>
            Payment Processing
          </h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Secure checkout system powered by Stripe
          </p>
          <div style={{
            background: 'var(--color-background)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            margin: '24px 0',
            textAlign: 'left'
          }}>
            <h4 style={{ color: 'var(--color-text-primary)', marginBottom: '8px' }}>
              Test Mode Information
            </h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>
              Use card number 4242 4242 4242 4242 for testing payment flows
            </p>
          </div>
          <button className="btn btn-primary">
            Proceed to Payment
          </button>
        </div>
      </Container>
    </CheckoutContainer>
  )
}