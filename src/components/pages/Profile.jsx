import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const ProfileContainer = styled.div`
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
  margin-bottom: 32px;
`

export const Profile = () => {
  return (
    <ProfileContainer>
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Profile Settings
        </Title>

        <div style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '48px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>👤</div>
          <h3 style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>
            Coming Soon
          </h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            User profile and account management features
          </p>
        </div>
      </Container>
    </ProfileContainer>
  )
}