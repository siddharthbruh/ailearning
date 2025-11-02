import React from 'react'
import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'
import { motion } from 'framer-motion'

const ServicesContainer = styled.div`
  min-height: calc(100vh - 70px);
  background-color: var(--color-background);
`

const HeroSection = styled.section`
  padding: 80px 20px;
  background: linear-gradient(135deg, var(--color-background) 0%, rgba(255, 70, 85, 0.1) 100%);
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 50%, rgba(255, 70, 85, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 70% 50%, rgba(255, 70, 85, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`

const HeroTitle = styled(motion.h1)`
  font-size: 42px;
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  margin-bottom: 20px;
  background: linear-gradient(135deg, var(--color-text-primary), var(--color-primary));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`

const HeroSubtitle = styled(motion.p)`
  font-size: 20px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const ServicesGrid = styled.section`
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`

const ServiceCard = styled(motion.div)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all var(--transition-normal);
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    border-color: var(--color-primary);
  }
`

const ServiceHeader = styled.div`
  padding: 40px 32px 24px;
  text-align: center;
  border-bottom: 1px solid var(--color-border);
  position: relative;

  ${props =>
    props.featured &&
    css`
      background: linear-gradient(135deg, rgba(255, 70, 85, 0.1) 0%, transparent 100%);

      &::before {
        content: 'MOST POPULAR';
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--color-primary);
        color: var(--color-text-primary);
        padding: 4px 16px;
        border-radius: 50px;
        font-size: 11px;
        font-weight: var(--font-weight-bold);
        letter-spacing: 1px;
      }
    `}

  @media (max-width: 768px) {
    padding: 32px 24px 20px;
  }
`

const ServiceIcon = styled.div`
  font-size: 64px;
  margin-bottom: 20px;
  color: var(--color-primary);

  @media (max-width: 768px) {
    font-size: 48px;
    margin-bottom: 16px;
  }
`

const ServiceName = styled.h3`
  font-size: 28px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 8px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`

const ServicePrice = styled.div`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: 8px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

const ServicePeriod = styled.div`
  color: var(--color-text-muted);
  font-size: 14px;
  font-weight: var(--font-weight-medium);
`

const ServiceBody = styled.div`
  padding: 32px;
`

const ServiceDescription = styled.p`
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 32px;
  font-size: 16px;
`

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 32px 0;
`

const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }

  .feature-icon {
    color: var(--color-primary);
    font-size: 18px;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .feature-text {
    flex: 1;
    line-height: 1.5;
  }

  .feature-title {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    margin-bottom: 2px;
  }
`

const ServiceFooter = styled.div`
  padding: 24px 32px;
  background-color: var(--color-background);

  @media (max-width: 768px) {
    padding: 20px 24px;
  }
`

const DeliveryTime = styled.div`
  text-align: center;
  margin-bottom: 16px;
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: var(--font-weight-medium);

  .delivery-highlight {
    color: var(--color-primary);
    font-weight: var(--font-weight-bold);
  }
`

const CTAButton = styled(Link)`
  display: block;
  width: 100%;
  padding: 16px 32px;
  background-color: ${props => props.featured ? 'var(--color-primary)' : 'transparent'};
  color: ${props => props.featured ? 'var(--color-text-primary)' : 'var(--color-primary)'};
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-md);
  text-align: center;
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  font-size: 16px;
  transition: all var(--transition-normal);
  cursor: pointer;

  &:hover {
    background-color: var(--color-primary);
    color: var(--color-text-primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }
`

const ComparisonSection = styled.section`
  padding: 80px 20px;
  background-color: var(--color-surface);

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const ComparisonHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto 60px;
  text-align: center;
`

const ComparisonTitle = styled(motion.h2)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

const ComparisonSubtitle = styled(motion.p)`
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const ComparisonTable = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  overflow-x: auto;
  background-color: var(--color-background);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
`

const TableGrid = styled.div`
  display: grid;
  grid-template-columns: 200px repeat(4, 1fr);
  min-width: 800px;

  @media (max-width: 1024px) {
    grid-template-columns: 180px repeat(4, 1fr);
  }
`

const TableHeader = styled.div`
  background-color: var(--color-surface-elevated);
  padding: 20px 16px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border);
  text-align: center;

  &:first-child {
    text-align: left;
  }
`

const TableRow = styled.div`
  display: contents;

  &:nth-child(even) > div {
    background-color: rgba(255, 255, 255, 0.02);
  }
`

const TableCell = styled.div`
  padding: 16px;
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  &:first-child {
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    justify-content: flex-start;
  }
`

const CheckIcon = styled.span`
  color: var(--color-success);
  font-size: 18px;
`

const CrossIcon = styled.span`
  color: var(--color-error);
  font-size: 18px;
`

const CTASection = styled.section`
  padding: 100px 20px;
  background: linear-gradient(135deg, rgba(255, 70, 85, 0.1) 0%, var(--color-background) 100%);
  text-align: center;
`

const CTAContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
`

export const Services = () => {
  const services = [
    {
      id: 1,
      icon: '🎨',
      name: 'Basic Edits',
      price: '$5-10',
      period: 'per showcase',
      description: 'Professional template-based editing service perfect for quick, high-quality results at an affordable price point.',
      deliveryTime: '24 hours',
      featured: false,
      features: [
        {
          icon: '✓',
          title: 'Template Selection',
          description: 'Choose from 20+ professional templates'
        },
        {
          icon: '✓',
          title: 'Standard Layout',
          description: 'Clean grid or showcase layouts'
        },
        {
          icon: '✓',
          title: 'Professional Quality',
          description: 'High-resolution output optimized for sharing'
        },
        {
          icon: '✓',
          title: '1 Revision Included',
          description: 'One round of revisions for perfection'
        },
        {
          icon: '✓',
          title: 'Email Support',
          description: 'Standard customer support via email'
        }
      ],
      link: '/gallery?filter=basic'
    },
    {
      id: 2,
      icon: '✨',
      name: 'Premium Showcases',
      price: '$15-25',
      period: 'per showcase',
      description: 'Enhanced editing service with custom layouts, special effects, and priority delivery for professional results.',
      deliveryTime: '12 hours',
      featured: true,
      features: [
        {
          icon: '✓',
          title: 'Custom Layouts',
          description: 'Personalized design tailored to your inventory'
        },
        {
          icon: '✓',
          title: 'Enhanced Effects',
          description: 'Professional visual effects and animations'
        },
        {
          icon: '✓',
          title: 'Priority Delivery',
          description: 'Fast 12-hour turnaround time'
        },
        {
          icon: '✓',
          title: '2 Revisions Included',
          description: 'Two rounds of revisions for complete satisfaction'
        },
        {
          icon: '✓',
          title: 'Priority Support',
          description: ' expedited customer support via Discord'
        },
        {
          icon: '✓',
          title: 'Source Files',
          description: 'Editable source files included'
        }
      ],
      link: '/gallery?filter=premium'
    },
    {
      id: 3,
      icon: '🎯',
      name: 'Custom Services',
      price: '$50+',
      period: 'starting at',
      description: 'Fully personalized editing service with direct designer communication and unlimited revisions for perfect results.',
      deliveryTime: '48-72 hours',
      featured: false,
      features: [
        {
          icon: '✓',
          title: 'Personal Consultation',
          description: '1-on-1 consultation with professional designer'
        },
        {
          icon: '✓',
          title: 'Unlimited Revisions',
          description: 'Unlimited revisions until you\'re satisfied'
        },
        {
          icon: '✓',
          title: 'Priority Support',
          description: 'Direct chat with your assigned designer'
        },
        {
          icon: '✓',
          title: 'Custom Requirements',
          description: 'Tailored to your specific needs and vision'
        },
        {
          icon: '✓',
          title: 'Express Delivery Option',
          description: '24-hour rush delivery available'
        },
        {
          icon: '✓',
          title: 'Commercial License',
          description: 'Full commercial usage rights included'
        }
      ],
      link: '/custom'
    },
    {
      id: 4,
      icon: '👑',
      name: 'Subscription',
      price: '$15',
      period: 'per month',
      description: 'All-access membership with unlimited basic edits, premium showcases, and exclusive template library.',
      deliveryTime: 'Instant access',
      featured: false,
      features: [
        {
          icon: '✓',
          title: 'Unlimited Basic Edits',
          description: 'Create unlimited basic showcases'
        },
        {
          icon: '✓',
          title: '5 Premium Monthly',
          description: '5 premium showcases included each month'
        },
        {
          icon: '✓',
          title: 'Exclusive Templates',
          description: 'Access to subscriber-only template collection'
        },
        {
          icon: '✓',
          title: 'Priority Support',
          description: '24/7 priority customer support'
        },
        {
          icon: '✓',
          title: 'Member Benefits',
          description: 'Special discounts on custom services'
        },
        {
          icon: '✓',
          title: 'Cancel Anytime',
          description: 'No long-term commitment required'
        }
      ],
      link: '/subscription'
    }
  ]

  const comparisonData = [
    { feature: 'Template Selection', basic: '✓', premium: '✓✓', custom: '✓✓✓', subscription: '✓✓✓' },
    { feature: 'Custom Layouts', basic: '✗', premium: '✓', custom: '✓✓✓', subscription: '✓✓' },
    { feature: 'Delivery Time', basic: '24h', premium: '12h', custom: '48-72h', subscription: 'Instant' },
    { feature: 'Revisions Included', basic: '1', premium: '2', custom: 'Unlimited', subscription: '3' },
    { feature: 'Priority Support', basic: '✗', premium: '✓', custom: '✓✓✓', subscription: '✓✓✓' },
    { feature: 'Source Files', basic: '✗', premium: '✓', custom: '✓✓✓', subscription: '✓' },
    { feature: 'Commercial License', basic: '✗', premium: '✗', custom: '✓✓✓', subscription: '✓' },
    { feature: 'Monthly Limit', basic: 'N/A', premium: 'N/A', custom: 'N/A', subscription: 'Unlimited+5' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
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
    <ServicesContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Professional Services for Every Need
          </HeroTitle>
          <HeroSubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            From quick templates to custom designs, choose the perfect service that fits your timeline and budget
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <ServicesGrid>
        <GridContainer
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
              <ServiceHeader featured={service.featured}>
                <ServiceIcon>{service.icon}</ServiceIcon>
                <ServiceName>{service.name}</ServiceName>
                <ServicePrice>{service.price}</ServicePrice>
                <ServicePeriod>{service.period}</ServicePeriod>
              </ServiceHeader>

              <ServiceBody>
                <ServiceDescription>{service.description}</ServiceDescription>

                <FeatureList>
                  {service.features.map((feature, index) => (
                    <FeatureItem key={index}>
                      <span className="feature-icon">{feature.icon}</span>
                      <div className="feature-text">
                        <div className="feature-title">{feature.title}</div>
                        {feature.description}
                      </div>
                    </FeatureItem>
                  ))}
                </FeatureList>
              </ServiceBody>

              <ServiceFooter>
                <DeliveryTime>
                  <span className="delivery-highlight">{service.deliveryTime}</span> average delivery time
                </DeliveryTime>
                <CTAButton to={service.link} featured={service.featured}>
                  Get Started
                </CTAButton>
              </ServiceFooter>
            </ServiceCard>
          ))}
        </GridContainer>
      </ServicesGrid>

      <ComparisonSection>
        <ComparisonHeader>
          <ComparisonTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Compare Our Services
          </ComparisonTitle>
          <ComparisonSubtitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Find the perfect service by comparing features, pricing, and delivery times
          </ComparisonSubtitle>
        </ComparisonHeader>

        <ComparisonTable>
          <TableGrid>
            <TableHeader>Feature</TableHeader>
            <TableHeader>Basic</TableHeader>
            <TableHeader>Premium</TableHeader>
            <TableHeader>Custom</TableHeader>
            <TableHeader>Subscription</TableHeader>

            {comparisonData.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.feature}</TableCell>
                <TableCell>{row.basic}</TableCell>
                <TableCell>{row.premium}</TableCell>
                <TableCell>{row.custom}</TableCell>
                <TableCell>{row.subscription}</TableCell>
              </TableRow>
            ))}
          </TableGrid>
        </ComparisonTable>
      </ComparisonSection>

      <CTASection>
        <CTAContent>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--color-text-primary)', marginBottom: '16px' }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
            Choose the service that best fits your needs and transform your Valorant inventory into a stunning showcase today.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/gallery" className="btn btn-primary" style={{ fontSize: '18px', padding: '16px 32px' }}>
              Browse Templates
            </Link>
            <Link to="/custom" className="btn btn-secondary" style={{ fontSize: '18px', padding: '16px 32px' }}>
              Custom Quote
            </Link>
          </div>
        </CTAContent>
      </CTASection>
    </ServicesContainer>
  )
}