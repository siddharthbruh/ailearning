import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const FooterContainer = styled.footer`
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  padding: 48px 0 24px;
  margin-top: auto;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 48px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 24px;
    text-align: center;
  }
`

const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const BrandLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
`

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 20px;
`

const BrandDescription = styled.p`
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 400px;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 640px) {
    justify-content: center;
  }
`

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  background-color: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: all var(--transition-normal);

  &:hover {
    background-color: var(--color-primary);
    color: var(--color-text-primary);
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }
`

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const SectionTitle = styled.h3`
  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: var(--font-weight-semibold);
  margin: 0;
`

const FooterLink = styled(Link)`
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-normal);

  &:hover {
    color: var(--color-primary);
  }
`

const ExternalLink = styled.a`
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-normal);

  &:hover {
    color: var(--color-primary);
  }
`

const BottomBar = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 0;
  border-top: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--color-text-muted);
  font-size: 14px;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
`

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  const productLinks = [
    { path: '/gallery', label: 'Gallery' },
    { path: '/services', label: 'Services' },
    { path: '/custom', label: 'Custom Orders' },
    { path: '/pricing', label: 'Pricing' },
  ]

  const companyLinks = [
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
    { path: '/careers', label: 'Careers' },
    { path: '/blog', label: 'Blog' },
  ]

  const supportLinks = [
    { path: '/help', label: 'Help Center' },
    { path: '/faq', label: 'FAQ' },
    { path: '/tutorials', label: 'Tutorials' },
    { path: '/status', label: 'System Status' },
  ]

  const legalLinks = [
    { path: '/privacy', label: 'Privacy Policy' },
    { path: '/terms', label: 'Terms of Service' },
    { path: '/refund', label: 'Refund Policy' },
    { path: '/cookies', label: 'Cookie Policy' },
  ]

  return (
    <FooterContainer>
      <FooterContent>
        <BrandSection>
          <BrandLogo>
            <LogoIcon>V</LogoIcon>
            <span>ValorantEdits</span>
          </BrandLogo>
          <BrandDescription>
            Professional digital editing services for Valorant account showcases.
            Transform your inventory into stunning visual presentations that capture attention and drive value.
          </BrandDescription>
          <SocialLinks>
            <SocialLink href="https://twitter.com" aria-label="Twitter">
              𝕏
            </SocialLink>
            <SocialLink href="https://discord.com" aria-label="Discord">
              💬
            </SocialLink>
            <SocialLink href="https://instagram.com" aria-label="Instagram">
              📷
            </SocialLink>
            <SocialLink href="https://youtube.com" aria-label="YouTube">
              ▶️
            </SocialLink>
          </SocialLinks>
        </BrandSection>

        <FooterSection>
          <SectionTitle>Product</SectionTitle>
          {productLinks.map(link => (
            <FooterLink key={link.path} to={link.path}>
              {link.label}
            </FooterLink>
          ))}
        </FooterSection>

        <FooterSection>
          <SectionTitle>Company</SectionTitle>
          {companyLinks.map(link => (
            <FooterLink key={link.path} to={link.path}>
              {link.label}
            </FooterLink>
          ))}
        </FooterSection>

        <FooterSection>
          <SectionTitle>Support</SectionTitle>
          {supportLinks.map(link => (
            <FooterLink key={link.path} to={link.path}>
              {link.label}
            </FooterLink>
          ))}
        </FooterSection>

        <FooterSection>
          <SectionTitle>Legal</SectionTitle>
          {legalLinks.map(link => (
            <FooterLink key={link.path} to={link.path}>
              {link.label}
            </FooterLink>
          ))}
        </FooterSection>
      </FooterContent>

      <BottomBar>
        <p>&copy; {currentYear} ValorantEdits. All rights reserved.</p>
        <p>Made with ❤️ for the Valorant community</p>
      </BottomBar>
    </FooterContainer>
  )
}