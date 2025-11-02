import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import styled, { css } from 'styled-components'

const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
  padding: 0;
`

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
`

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  text-decoration: none;
  transition: all var(--transition-normal);

  &:hover {
    transform: scale(1.05);
  }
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

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background-color: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    flex-direction: column;
    padding: 20px;
    gap: 16px;
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-normal);

    ${props =>
      props.isOpen &&
      css`
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      `}
  }
`

const NavLink = styled(Link)`
  color: var(--color-text-secondary);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  padding: 8px 0;
  border-bottom: 2px solid transparent;
  transition: all var(--transition-normal);
  position: relative;

  &:hover,
  &.active {
    color: var(--color-primary);
  }

  &.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    right: 0;
    height: 2px;
    background-color: var(--color-primary);
  }

  @media (max-width: 768px) {
    width: 100%;
    text-align: center;
    padding: 12px 0;
    border-bottom: 1px solid var(--color-border);

    &.active::after {
      display: none;
    }

    &.active {
      background-color: var(--color-primary-light);
      border-radius: var(--radius-md);
    }
  }
`

const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
  }
`

const MobileMenuButton = styled.button`
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;

  @media (max-width: 768px) {
    display: flex;
  }
`

const MenuLine = styled.span`
  width: 24px;
  height: 2px;
  background-color: var(--color-text-primary);
  transition: all var(--transition-normal);

  ${props =>
    props.isOpen &&
    css`
      &:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      &:nth-child(2) {
        opacity: 0;
      }
      &:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
      }
    `}
`

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' },
  ]

  const handleAuth = (action) => {
    // This would integrate with your auth system
    console.log(`${action} clicked`)
    navigate(action === 'login' ? '/login' : '/register')
  }

  return (
    <HeaderContainer $scrolled={scrolled}>
      <HeaderContent>
        <Logo to="/">
          <LogoIcon>V</LogoIcon>
          <span>ValorantEdits</span>
        </Logo>

        <Navigation isOpen={isMenuOpen}>
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.label}
            </NavLink>
          ))}
        </Navigation>

        <AuthButtons>
          <button
            className="btn btn-outline"
            onClick={() => handleAuth('login')}
          >
            Login
          </button>
          <button
            className="btn btn-primary"
            onClick={() => handleAuth('register')}
          >
            Sign Up
          </button>
        </AuthButtons>

        <MobileMenuButton
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <MenuLine isOpen={isMenuOpen} />
          <MenuLine isOpen={isMenuOpen} />
          <MenuLine isOpen={isMenuOpen} />
        </MobileMenuButton>
      </HeaderContent>
    </HeaderContainer>
  )
}