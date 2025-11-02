import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const HomeContainer = styled.div`
  min-height: calc(100vh - 70px);
`

const HeroSection = styled.section`
  padding: 80px 20px;
  text-align: center;
  background: linear-gradient(135deg, var(--color-background) 0%, rgba(255, 70, 85, 0.1) 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, rgba(255, 70, 85, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(255, 70, 85, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 60px 20px 40px;
  }
`

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`

const HeroBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 70, 85, 0.1);
  border: 1px solid var(--color-primary);
  border-radius: 50px;
  padding: 8px 16px;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  margin-bottom: 24px;

  @media (max-width: 768px) {
    font-size: 12px;
    margin-bottom: 16px;
  }
`

const HeroTitle = styled(motion.h1)`
  font-size: 48px;
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-primary));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 32px;
    margin-bottom: 16px;
  }
`

const HeroSubtitle = styled(motion.p)`
  font-size: 20px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 32px;
  }
`

const HeroActions = styled(motion.div)`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`

const TrustSection = styled.section`
  padding: 60px 20px;
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
`

const TrustContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  text-align: center;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

const TrustItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`

const TrustIcon = styled.div`
  font-size: 32px;
  color: var(--color-primary);
`

const TrustText = styled.div`
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: var(--font-weight-medium);
`

const ServicesSection = styled.section`
  padding: 80px 20px;
  background-color: var(--color-background);

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`

const SectionTitle = styled(motion.h2)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

const SectionSubtitle = styled(motion.p)`
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const ServicesGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

const ServiceCard = styled(motion.div)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 32px;
  text-align: center;
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-primary-hover));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--transition-normal);
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    border-color: var(--color-primary);
  }

  @media (max-width: 768px) {
    padding: 24px;
  }
`

const ServiceIcon = styled.div`
  font-size: 48px;
  margin-bottom: 20px;
  color: var(--color-primary);

  @media (max-width: 768px) {
    font-size: 40px;
    margin-bottom: 16px;
  }
`

const ServiceTitle = styled.h3`
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 12px;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`

const ServicePrice = styled.div`
  font-size: 28px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`

const ServiceDescription = styled.p`
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
  flex-grow: 1;
`

const ServiceFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  text-align: left;
`

const ServiceFeature = styled.li`
  color: var(--color-text-secondary);
  padding: 4px 0;
  position: relative;
  padding-left: 20px;

  &::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--color-primary);
    font-weight: bold;
  }
`

const FeaturedSection = styled.section`
  padding: 80px 20px;
  background-color: var(--color-surface);

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const FeaturedGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }
`

const FeaturedItem = styled.div`
  background-color: var(--color-background);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
`

const FeaturedImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  font-weight: bold;
`

const FeaturedInfo = styled.div`
  padding: 16px;
`

const FeaturedTitle = styled.h4`
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: 4px;
`

const FeaturedPrice = styled.div`
  font-size: 14px;
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
`

const CTASection = styled.section`
  padding: 100px 20px;
  background: linear-gradient(135deg, rgba(255, 70, 85, 0.1) 0%, var(--color-background) 100%);
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255, 70, 85, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
`

const CTAContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`

const CTATitle = styled.h2`
  font-size: 32px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`

const CTASubtitle = styled.p`
  font-size: 18px;
  color: var(--color-text-secondary);
  margin-bottom: 32px;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

export const Home = () => {
  const services = [
    {
      id: 1,
      icon: '🎨',
      title: 'Basic Edits',
      price: '$5-10',
      description: 'Quick templates with standard layouts for professional showcase',
      features: ['24hr delivery', 'Standard layouts', 'Professional quality', '1 revision included'],
      link: '/gallery?filter=basic'
    },
    {
      id: 2,
      icon: '✨',
      title: 'Premium Showcases',
      price: '$15-25',
      description: 'Professional design with custom layouts and enhanced visuals',
      features: ['12hr delivery', 'Custom layouts', 'Enhanced effects', '2 revisions included'],
      link: '/gallery?filter=premium'
    },
    {
      id: 3,
      icon: '🎯',
      title: 'Custom Services',
      price: '$50+',
      description: 'Personalized editing with dedicated designer communication',
      features: ['Priority support', 'Multiple revisions', 'Direct designer chat', 'Custom requirements'],
      link: '/custom'
    },
    {
      id: 4,
      icon: '👑',
      title: 'Subscription',
      price: '$15/mo',
      description: 'Unlimited access to exclusive templates and member benefits',
      features: ['Unlimited basic edits', '5 premium/month', 'Exclusive templates', 'Member benefits'],
      link: '/subscription'
    }
  ]

  const featuredItems = [
    { id: 1, title: 'Viper Showcase', price: '$12' },
    { id: 2, title: 'Knife Collection', price: '$18' },
    { id: 3, title: 'Reyna Premium', price: '$25' },
    { id: 4, title: 'Agent Bundle', price: '$35' },
    { id: 5, title: 'Skin Grid Pro', price: '$15' },
    { id: 6, title: 'Custom Layout', price: '$45' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroBadge
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            🔥 Trusted by 10,000+ Valorant players
          </HeroBadge>

          <HeroTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Professional Account Showcases That Get You Noticed
          </HeroTitle>

          <HeroSubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Transform your Valorant inventory into stunning visual presentations that capture attention and drive value when selling your account.
          </HeroSubtitle>

          <HeroActions
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/gallery" className="btn btn-primary">
              Browse Gallery
            </Link>
            <Link to="/custom" className="btn btn-secondary">
              Custom Order
            </Link>
          </HeroActions>
        </HeroContent>
      </HeroSection>

      <TrustSection>
        <TrustContent>
          <TrustItem>
            <TrustIcon>⚡</TrustIcon>
            <TrustText>Fast Delivery</TrustText>
          </TrustItem>
          <TrustItem>
            <TrustIcon>💎</TrustIcon>
            <TrustText>Professional Quality</TrustText>
          </TrustItem>
          <TrustItem>
            <TrustIcon>🔒</TrustIcon>
            <TrustText>Secure Payment</TrustText>
          </TrustItem>
          <TrustItem>
            <TrustIcon>😊</TrustIcon>
            <TrustText>Satisfaction Guarantee</TrustText>
          </TrustItem>
        </TrustContent>
      </TrustSection>

      <ServicesSection>
        <SectionHeader>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Choose Your Perfect Service
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From quick templates to custom designs, we have the perfect solution for every budget and timeline
          </SectionSubtitle>
        </SectionHeader>

        <ServicesGrid
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServicePrice>{service.price}</ServicePrice>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ServiceFeatures>
                {service.features.map((feature, index) => (
                  <ServiceFeature key={index}>{feature}</ServiceFeature>
                ))}
              </ServiceFeatures>
              <Link to={service.link} className="btn btn-primary" style={{ width: '100%' }}>
                Get Started
              </Link>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </ServicesSection>

      <FeaturedSection>
        <SectionHeader>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured Showcases
          </SectionTitle>
          <SectionSubtitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            See what our customers have created with our editing services
          </SectionSubtitle>
        </SectionHeader>

        <FeaturedGrid
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featuredItems.map((item) => (
            <FeaturedItem
              key={item.id}
              as={motion.div}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              onClick={() => window.location.href = '/gallery'}
            >
              <FeaturedImage>Preview</FeaturedImage>
              <FeaturedInfo>
                <FeaturedTitle>{item.title}</FeaturedTitle>
                <FeaturedPrice>From {item.price}</FeaturedPrice>
              </FeaturedInfo>
            </FeaturedItem>
          ))}
        </FeaturedGrid>
      </FeaturedSection>

      <CTASection>
        <CTAContent>
          <CTATitle>Ready to Transform Your Account?</CTATitle>
          <CTASubtitle>
            Join thousands of Valorant players who have elevated their account showcases with our professional editing services.
          </CTASubtitle>
          <Link to="/gallery" className="btn btn-primary" style={{ fontSize: '18px', padding: '16px 32px' }}>
            Start Your Journey
          </Link>
        </CTAContent>
      </CTASection>
    </HomeContainer>
  )
}