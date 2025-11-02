import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const PricingContainer = styled.div`
  min-height: calc(100vh - 70px);
  background-color: var(--color-background);
`

const HeroSection = styled.section`
  padding: 80px 20px;
  background: linear-gradient(135deg, var(--color-background) 0%, rgba(255, 70, 85, 0.1) 100%);
  text-align: center;
`

const HeroTitle = styled(motion.h1)`
  font-size: 42px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`

const HeroSubtitle = styled(motion.p)`
  font-size: 20px;
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const PricingGrid = styled.section`
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 60px 20px;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
`

const PricingCard = styled(motion.div)`
  background-color: var(--color-surface);
  border: ${props => props.featured ? '2px solid var(--color-primary)' : '1px solid var(--color-border)'};
  border-radius: var(--radius-xl);
  padding: 40px 32px;
  text-align: center;
  position: relative;
  transition: all var(--transition-normal);

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
  }

  ${props => props.featured && `
    background: linear-gradient(135deg, rgba(255, 70, 85, 0.05) 0%, var(--color-surface) 100%);

    &::before {
      content: 'BEST VALUE';
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
      color: white;
      padding: 8px 24px;
      border-radius: 50px;
      font-size: 12px;
      font-weight: bold;
      letter-spacing: 1px;
    }
  `}

  @media (max-width: 768px) {
    padding: 32px 24px;
  }
`

const CardTitle = styled.h3`
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;
`

const CardPrice = styled.div`
  font-size: 48px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: 8px;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`

const CardPeriod = styled.div`
  color: var(--color-text-muted);
  font-size: 16px;
  margin-bottom: 32px;
`

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 32px 0;
  text-align: left;
`

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }

  .check {
    color: var(--color-success);
    font-size: 18px;
    flex-shrink: 0;
  }

  .cross {
    color: var(--color-error);
    font-size: 18px;
    flex-shrink: 0;
  }
`

const CTAButton = styled(Link)`
  display: inline-block;
  width: 100%;
  padding: 16px 32px;
  background-color: ${props => props.featured ? 'var(--color-primary)' : 'transparent'};
  color: ${props => props.featured ? 'white' : 'var(--color-primary)'};
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-md);
  text-align: center;
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  font-size: 16px;
  transition: all var(--transition-normal);

  &:hover {
    background-color: var(--color-primary);
    color: white;
    transform: translateY(-2px);
  }
`

const FAQSection = styled.section`
  padding: 80px 20px;
  background-color: var(--color-surface);
`

const FAQContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const FAQTitle = styled(motion.h2)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: 48px;
`

const FAQItem = styled.details`
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin-bottom: 16px;
  overflow: hidden;

  summary {
    padding: 24px;
    cursor: pointer;
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    transition: background-color var(--transition-normal);

    &:hover {
      background-color: var(--color-surface-elevated);
    }

    &::marker {
      color: var(--color-primary);
    }
  }

  &[open] summary {
    background-color: var(--color-surface-elevated);
    border-bottom: 1px solid var(--color-border);
  }

  .faq-content {
    padding: 0 24px 24px;
    color: var(--color-text-secondary);
    line-height: 1.6;
  }
`

export const Pricing = () => {
  const pricingPlans = [
    {
      title: 'Basic Edits',
      price: '$5-10',
      period: 'per showcase',
      featured: false,
      link: '/gallery?filter=basic',
      features: [
        { text: '20+ Professional Templates', included: true },
        { text: 'Standard Grid Layouts', included: true },
        { text: 'High-Resolution Output', included: true },
        { text: '24-Hour Delivery', included: true },
        { text: '1 Revision Included', included: true },
        { text: 'Email Support', included: true },
        { text: 'Custom Layouts', included: false },
        { text: 'Priority Support', included: false },
        { text: 'Source Files', included: false },
      ]
    },
    {
      title: 'Premium Showcases',
      price: '$15-25',
      period: 'per showcase',
      featured: true,
      link: '/gallery?filter=premium',
      features: [
        { text: 'Custom Layouts', included: true },
        { text: 'Enhanced Visual Effects', included: true },
        { text: 'Professional Animation', included: true },
        { text: '12-Hour Priority Delivery', included: true },
        { text: '2 Revisions Included', included: true },
        { text: 'Priority Discord Support', included: true },
        { text: 'Source Files Included', included: true },
        { text: 'Agent-Specific Themes', included: true },
        { text: 'Color Customization', included: true },
      ]
    },
    {
      title: 'Custom Services',
      price: '$50+',
      period: 'starting at',
      featured: false,
      link: '/custom',
      features: [
        { text: '1-on-1 Design Consultation', included: true },
        { text: 'Fully Custom Designs', included: true },
        { text: 'Unlimited Revisions', included: true },
        { text: 'Direct Designer Communication', included: true },
        { text: '24-Hour Rush Delivery', included: true },
        { text: 'Commercial License', included: true },
        { text: 'Custom Animations', included: true },
        { text: 'Brand Integration', included: true },
        { text: 'Multiple Format Delivery', included: true },
      ]
    },
    {
      title: 'Subscription',
      price: '$15',
      period: 'per month',
      featured: false,
      link: '/subscription',
      features: [
        { text: 'Unlimited Basic Edits', included: true },
        { text: '5 Premium Showcases Monthly', included: true },
        { text: 'Exclusive Template Library', included: true },
        { text: 'Instant Access & Delivery', included: true },
        { text: '24/7 Priority Support', included: true },
        { text: 'Member-Only Discounts', included: true },
        { text: 'Early Access to Templates', included: true },
        { text: 'Custom Watermark Options', included: true },
        { text: 'Cancel Anytime', included: true },
      ]
    }
  ]

  const faqs = [
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, PayPal, Apple Pay, Google Pay, and select cryptocurrencies through our secure payment processor.'
    },
    {
      question: 'Can I get a refund if I\'m not satisfied?',
      answer: 'Yes! We offer a 100% satisfaction guarantee. If you\'re not completely satisfied with your showcase, we\'ll either revise it until you\'re happy or provide a full refund within 7 days of delivery.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Basic edits are delivered within 24 hours, premium showcases within 12 hours, and custom services typically take 48-72 hours depending on complexity. Rush delivery options are available for an additional fee.'
    },
    {
      question: 'What file formats do you provide?',
      answer: 'We provide high-resolution PNG files by default, but can also deliver JPG, WEBP, or source files (PSD/AI) for premium and custom orders upon request.'
    },
    {
      question: 'Can I use the showcases for commercial purposes?',
      answer: 'Basic and premium showcases include personal use licenses. Commercial licenses are included with custom services or can be purchased separately for other packages.'
    },
    {
      question: 'Do you offer bulk discounts?',
      answer: 'Yes! We offer volume discounts for orders of 10 or more showcases. Contact us through the custom order form for a personalized quote on bulk orders.'
    }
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
    <PricingContainer>
      <HeroSection>
        <HeroTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Simple, Transparent Pricing
        </HeroTitle>
        <HeroSubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Choose the perfect plan for your needs. No hidden fees, cancel anytime.
        </HeroSubtitle>
      </HeroSection>

      <PricingGrid>
        <Grid
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={plan.title}
              featured={plan.featured}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <CardTitle>{plan.title}</CardTitle>
              <CardPrice>{plan.price}</CardPrice>
              <CardPeriod>{plan.period}</CardPeriod>

              <FeatureList>
                {plan.features.map((feature, featureIndex) => (
                  <FeatureItem key={featureIndex}>
                    <span className={feature.included ? 'check' : 'cross'}>
                      {feature.included ? '✓' : '✗'}
                    </span>
                    {feature.text}
                  </FeatureItem>
                ))}
              </FeatureList>

              <CTAButton to={plan.link} featured={plan.featured}>
                Get Started
              </CTAButton>
            </PricingCard>
          ))}
        </Grid>
      </PricingGrid>

      <FAQSection>
        <FAQContainer>
          <FAQTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </FAQTitle>

          {faqs.map((faq, index) => (
            <FAQItem key={index}>
              <summary>{faq.question}</summary>
              <div className="faq-content">
                {faq.answer}
              </div>
            </FAQItem>
          ))}
        </FAQContainer>
      </FAQSection>
    </PricingContainer>
  )
}