import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ConfirmationContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
  display: flex;
  align-items: center;
  justify-content: center;
`

const ConfirmationCard = styled(motion.div)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 48px;
  text-align: center;
  max-width: 600px;
  width: 100%;
  box-shadow: var(--shadow-xl);
`

const SuccessIcon = styled.div`
  font-size: 80px;
  color: var(--color-success);
  margin-bottom: 24px;
`

const Title = styled.h1`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;
`

const Message = styled.p`
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 32px;
`

const OrderInfo = styled.div`
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 24px;
  margin-bottom: 32px;
  text-align: left;
`

const OrderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
    font-weight: var(--font-weight-bold);
    color: var(--color-primary);
    padding-top: 16px;
  }
`

const Actions = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
`

export const OrderConfirmation = () => {
  const orderNumber = 'VO-' + Math.random().toString(36).substr(2, 9).toUpperCase()

  return (
    <ConfirmationContainer>
      <ConfirmationCard
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <SuccessIcon>✅</SuccessIcon>
        <Title>Order Confirmed!</Title>
        <Message>
          Thank you for your order! We've received your request and will begin working on your showcase right away.
        </Message>

        <OrderInfo>
          <OrderRow>
            <span>Order Number:</span>
            <span>{orderNumber}</span>
          </OrderRow>
          <OrderRow>
            <span>Service Type:</span>
            <span>Premium Showcase</span>
          </OrderRow>
          <OrderRow>
            <span>Estimated Delivery:</span>
            <span>12 hours</span>
          </OrderRow>
          <OrderRow>
            <span>Total Amount:</span>
            <span>$25.00</span>
          </OrderRow>
        </OrderInfo>

        <Actions>
          <Link to="/dashboard" className="btn btn-primary">
            View Order Status
          </Link>
          <Link to="/gallery" className="btn btn-secondary">
            Browse More Templates
          </Link>
        </Actions>

        <div style={{ marginTop: '32px' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
            A confirmation email has been sent to your registered email address.
            You'll receive updates as your order progresses.
          </p>
        </div>
      </ConfirmationCard>
    </ConfirmationContainer>
  )
}