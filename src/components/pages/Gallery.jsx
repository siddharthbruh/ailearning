import React, { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import styled from 'styled-components'

const GalleryContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
`

const GalleryHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto 40px;
  text-align: center;
`

const GalleryTitle = styled(motion.h1)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

const GallerySubtitle = styled(motion.p)`
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const FilterSection = styled.div`
  max-width: 1200px;
  margin: 0 auto 40px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
    margin-bottom: 24px;
  }
`

const FilterRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }

  &:last-child {
    margin-bottom: 0;
  }
`

const SearchContainer = styled.div`
  flex: 1;
  min-width: 280px;
  position: relative;
`

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 16px 12px 44px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: 16px;
  transition: all var(--transition-normal);

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(255, 70, 85, 0.1);
  }

  &::placeholder {
    color: var(--color-text-muted);
  }
`

const SearchIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  pointer-events: none;
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const FilterLabel = styled.label`
  font-size: 12px;
  font-weight: var(--font-weight-medium);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const FilterSelect = styled.select`
  padding: 12px 16px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: 14px;
  min-width: 150px;
  cursor: pointer;
  transition: all var(--transition-normal);

  &:focus {
    border-color: var(--color-primary);
    outline: none;
    box-shadow: 0 0 0 3px rgba(255, 70, 85, 0.1);
  }
`

const FilterTags = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`

const FilterTag = styled.button`
  padding: 8px 16px;
  background-color: ${props =>
    props.active ? 'var(--color-primary)' : 'var(--color-background)'
  };
  border: 1px solid ${props =>
    props.active ? 'var(--color-primary)' : 'var(--color-border)'
  };
  border-radius: 50px;
  color: ${props =>
    props.active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'
  };
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-normal);

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`

const GalleryGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const GalleryItem = styled(motion.div)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-normal);
  position: relative;

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    border-color: var(--color-primary);

    .item-overlay {
      opacity: 1;
    }
  }
`

const ItemImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg,
    ${props => props.gradient || 'var(--color-primary)'},
    ${props => props.gradientSecondary || 'var(--color-primary-hover)'}
  );
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  font-weight: bold;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.1);
  }
`

const ItemBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: ${props => {
    switch (props.type) {
      case 'basic': return 'var(--color-success)';
      case 'premium': return 'var(--color-warning)';
      case 'exclusive': return 'var(--color-primary)';
      default: return 'var(--color-text-muted)';
    }
  }};
  color: var(--color-text-primary);
  padding: 4px 12px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 2;
`

const ItemOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-normal);
  z-index: 3;
`

const OverlayButtons = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
`

const OverlayText = styled.div`
  color: var(--color-text-primary);
  text-align: center;
  font-size: 14px;
`

const ItemContent = styled.div`
  padding: 20px;
`

const ItemTitle = styled.h3`
  font-size: 18px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 8px;
  line-height: 1.3;
`

const ItemDescription = styled.p`
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const ItemFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const ItemPrice = styled.div`
  font-size: 20px;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
`

const ItemRating = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-text-muted);
  font-size: 14px;
`

const LoadMoreContainer = styled.div`
  text-align: center;
  margin-top: 60px;
`

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: var(--color-text-secondary);

  h3 {
    font-size: 24px;
    font-weight: var(--font-weight-bold);
    color: var(--color-text-primary);
    margin-bottom: 16px;
  }

  p {
    font-size: 16px;
    margin-bottom: 24px;
  }
`

export const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [serviceType, setServiceType] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [theme, setTheme] = useState('')
  const [sortBy, setSortBy] = useState('popular')
  const [visibleItems, setVisibleItems] = useState(12)

  // Mock data - in a real app this would come from an API
  const allItems = [
    {
      id: 1,
      title: 'Viper\'s Legacy Showcase',
      description: 'Professional layout featuring Viper-themed design elements and stunning visual effects',
      price: 12,
      type: 'basic',
      rating: 4.8,
      reviews: 124,
      gradient: '#ff4655',
      gradientSecondary: '#ff6b7a',
      theme: 'agent'
    },
    {
      id: 2,
      title: 'Premium Knife Collection',
      description: 'Elegant display for your rare knife collection with premium effects and animations',
      price: 25,
      type: 'premium',
      rating: 4.9,
      reviews: 89,
      gradient: '#ff9800',
      gradientSecondary: '#ffb74d',
      theme: 'weapon'
    },
    {
      id: 3,
      title: 'Reyna Exclusive Bundle',
      description: 'Exclusive Reyna-themed showcase with custom animations and professional design',
      price: 35,
      type: 'exclusive',
      rating: 5.0,
      reviews: 56,
      gradient: '#9c27b0',
      gradientSecondary: '#ba68c8',
      theme: 'agent'
    },
    {
      id: 4,
      title: 'Classic Grid Layout',
      description: 'Clean and organized grid layout perfect for displaying large skin collections',
      price: 8,
      type: 'basic',
      rating: 4.6,
      reviews: 203,
      gradient: '#2196f3',
      gradientSecondary: '#64b5f6',
      theme: 'minimal'
    },
    {
      id: 5,
      title: 'Chamber Elite Design',
      description: 'Sophisticated Chamber-inspired design with luxury aesthetics and smooth transitions',
      price: 28,
      type: 'premium',
      rating: 4.9,
      reviews: 67,
      gradient: '#795548',
      gradientSecondary: '#a1887f',
      theme: 'agent'
    },
    {
      id: 6,
      title: 'Rainbow Skin Parade',
      description: 'Vibrant and colorful showcase perfect for displaying diverse skin collections',
      price: 15,
      type: 'basic',
      rating: 4.7,
      reviews: 145,
      gradient: '#e91e63',
      gradientSecondary: '#f06292',
      theme: 'colorful'
    },
    {
      id: 7,
      title: 'Phoenix Rising Theme',
      description: 'Fiery Phoenix-themed design with dynamic effects and bold typography',
      price: 30,
      type: 'premium',
      rating: 4.8,
      reviews: 78,
      gradient: '#ff5722',
      gradientSecondary: '#ff8a65',
      theme: 'agent'
    },
    {
      id: 8,
      title: 'Minimalist Professional',
      description: 'Clean, minimalist design focusing on elegance and professional presentation',
      price: 10,
      type: 'basic',
      rating: 4.5,
      reviews: 189,
      gradient: '#607d8b',
      gradientSecondary: '#90a4ae',
      theme: 'minimal'
    },
    {
      id: 9,
      title: 'Jett Ultimate Bundle',
      description: 'Ultimate Jett-inspired showcase with premium effects and exclusive features',
      price: 45,
      type: 'exclusive',
      rating: 5.0,
      reviews: 34,
      gradient: '#00bcd4',
      gradientSecondary: '#4dd0e1',
      theme: 'agent'
    }
  ]

  const filteredAndSortedItems = useMemo(() => {
    let filtered = allItems.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = !serviceType || item.type === serviceType
      const matchesPrice = !priceRange || {
        '0-10': item.price <= 10,
        '10-25': item.price > 10 && item.price <= 25,
        '25+': item.price > 25
      }[priceRange]
      const matchesTheme = !theme || item.theme === theme

      return matchesSearch && matchesType && matchesPrice && matchesTheme
    })

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'popular':
        default:
          return b.reviews - a.reviews
      }
    })

    return filtered
  }, [allItems, searchTerm, serviceType, priceRange, theme, sortBy])

  const displayedItems = filteredAndSortedItems.slice(0, visibleItems)

  const loadMore = () => {
    setVisibleItems(prev => prev + 6)
  }

  const handleItemClick = (item) => {
    // This would open a detailed view or modal
    console.log('Item clicked:', item)
  }

  const handleQuickPurchase = (e, item) => {
    e.stopPropagation()
    // This would add item to cart or go to checkout
    console.log('Quick purchase:', item)
  }

  const handleCustomize = (e, item) => {
    e.stopPropagation()
    // This would go to custom order with item pre-selected
    console.log('Customize:', item)
  }

  if (displayedItems.length === 0) {
    return (
      <GalleryContainer>
        <GalleryHeader>
          <GalleryTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Gallery
          </GalleryTitle>
          <GallerySubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Browse our collection of professional Valorant account showcases
          </GallerySubtitle>
        </GalleryHeader>

        <FilterSection>
          <FilterRow>
            <SearchContainer>
              <SearchIcon>🔍</SearchIcon>
              <SearchInput
                type="text"
                placeholder="Search showcases..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchContainer>
          </FilterRow>
        </FilterSection>

        <EmptyState>
          <h3>No showcases found</h3>
          <p>Try adjusting your filters or search terms to find what you're looking for.</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setSearchTerm('')
              setServiceType('')
              setPriceRange('')
              setTheme('')
            }}
          >
            Clear Filters
          </button>
        </EmptyState>
      </GalleryContainer>
    )
  }

  return (
    <GalleryContainer>
      <GalleryHeader>
        <GalleryTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Gallery
        </GalleryTitle>
        <GallerySubtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Browse our collection of professional Valorant account showcases
        </GallerySubtitle>
      </GalleryHeader>

      <FilterSection>
        <FilterRow>
          <SearchContainer>
            <SearchIcon>🔍</SearchIcon>
            <SearchInput
              type="text"
              placeholder="Search showcases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>

          <FilterGroup>
            <FilterLabel>Sort By</FilterLabel>
            <FilterSelect value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </FilterSelect>
          </FilterGroup>
        </FilterRow>

        <FilterRow>
          <FilterGroup style={{ flex: 1 }}>
            <FilterLabel>Service Type</FilterLabel>
            <FilterTags>
              <FilterTag
                active={!serviceType}
                onClick={() => setServiceType('')}
              >
                All Types
              </FilterTag>
              <FilterTag
                active={serviceType === 'basic'}
                onClick={() => setServiceType('basic')}
              >
                Basic ($5-10)
              </FilterTag>
              <FilterTag
                active={serviceType === 'premium'}
                onClick={() => setServiceType('premium')}
              >
                Premium ($15-25)
              </FilterTag>
              <FilterTag
                active={serviceType === 'exclusive'}
                onClick={() => setServiceType('exclusive')}
              >
                Exclusive ($30+)
              </FilterTag>
            </FilterTags>
          </FilterGroup>
        </FilterRow>

        <FilterRow>
          <FilterGroup style={{ flex: 1 }}>
            <FilterLabel>Price Range</FilterLabel>
            <FilterTags>
              <FilterTag
                active={!priceRange}
                onClick={() => setPriceRange('')}
              >
                All Prices
              </FilterTag>
              <FilterTag
                active={priceRange === '0-10'}
                onClick={() => setPriceRange('0-10')}
              >
                Under $10
              </FilterTag>
              <FilterTag
                active={priceRange === '10-25'}
                onClick={() => setPriceRange('10-25')}
              >
                $10-$25
              </FilterTag>
              <FilterTag
                active={priceRange === '25+'}
                onClick={() => setPriceRange('25+')}
              >
                $25+
              </FilterTag>
            </FilterTags>
          </FilterGroup>
        </FilterRow>

        <FilterRow>
          <FilterGroup style={{ flex: 1 }}>
            <FilterLabel>Theme</FilterLabel>
            <FilterTags>
              <FilterTag
                active={!theme}
                onClick={() => setTheme('')}
              >
                All Themes
              </FilterTag>
              <FilterTag
                active={theme === 'agent'}
                onClick={() => setTheme('agent')}
              >
                Agent-Specific
              </FilterTag>
              <FilterTag
                active={theme === 'weapon'}
                onClick={() => setTheme('weapon')}
              >
                Weapon-Focused
              </FilterTag>
              <FilterTag
                active={theme === 'minimal'}
                onClick={() => setTheme('minimal')}
              >
                Minimal
              </FilterTag>
              <FilterTag
                active={theme === 'colorful'}
                onClick={() => setTheme('colorful')}
              >
                Colorful
              </FilterTag>
            </FilterTags>
          </FilterGroup>
        </FilterRow>
      </FilterSection>

      <GalleryGrid>
        {displayedItems.map((item, index) => (
          <GalleryItem
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={() => handleItemClick(item)}
          >
            <ItemImage gradient={item.gradient} gradientSecondary={item.gradientSecondary}>
              <ItemBadge type={item.type}>{item.type}</ItemBadge>
              Preview
              <ItemOverlay className="item-overlay">
                <OverlayButtons>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => handleQuickPurchase(e, item)}
                  >
                    Quick Purchase
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={(e) => handleCustomize(e, item)}
                  >
                    Customize
                  </button>
                </OverlayButtons>
                <OverlayText>Click to view details</OverlayText>
              </ItemOverlay>
            </ItemImage>
            <ItemContent>
              <ItemTitle>{item.title}</ItemTitle>
              <ItemDescription>{item.description}</ItemDescription>
              <ItemFooter>
                <ItemPrice>${item.price}</ItemPrice>
                <ItemRating>
                  ⭐ {item.rating} ({item.reviews})
                </ItemRating>
              </ItemFooter>
            </ItemContent>
          </GalleryItem>
        ))}
      </GalleryGrid>

      {visibleItems < filteredAndSortedItems.length && (
        <LoadMoreContainer>
          <button className="btn btn-secondary" onClick={loadMore}>
            Load More ({filteredAndSortedItems.length - visibleItems} remaining)
          </button>
        </LoadMoreContainer>
      )}
    </GalleryContainer>
  )
}