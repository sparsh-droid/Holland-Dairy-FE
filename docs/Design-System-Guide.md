# Holland Dairy ERP - Unified Design System Guide

## Overview

This comprehensive design system ensures consistent visual design across all pages of the Holland Dairy ERP application. It provides a centralized CSS architecture with shared stylesheets, common design patterns, reusable CSS classes, and standardized spacing and sizing conventions.

## Architecture

### File Structure
```
src/styles/
├── unified-design-system.css    # Core design system (MUST be imported first)
├── design-system.css            # Legacy design system (being phased out)
├── layout-enhancements.css      # Navigation and layout components
├── page-enhancements.css        # Page-specific styling patterns
├── dashboard-enhancements.css   # Dashboard-specific enhancements
├── animations.css               # Animation utilities
└── returns-management.css       # Returns page specific styles
```

### Import Order (in index.css)
```css
/* Import unified design system - MUST be first */
@import './styles/unified-design-system.css';

/* Import existing custom styles */
@import './styles/design-system.css';
@import './styles/dashboard-enhancements.css';
@import './styles/animations.css';
@import './styles/returns-management.css';
@import './styles/layout-enhancements.css';
@import './styles/page-enhancements.css';
```

## Design Tokens

### Color System

#### Brand Colors
```css
--hd-brand-primary: #2563eb;    /* Primary blue */
--hd-brand-secondary: #0ea5e9;  /* Secondary cyan */
--hd-brand-accent: #10b981;     /* Success green */
--hd-brand-warning: #f59e0b;    /* Warning amber */
--hd-brand-danger: #ef4444;     /* Danger red */
--hd-brand-success: #22c55e;    /* Success green */
```

#### Color Scales
Each color has a complete scale from 50 (lightest) to 950 (darkest):
- `--hd-primary-50` to `--hd-primary-950`
- `--hd-secondary-50` to `--hd-secondary-950`
- `--hd-gray-50` to `--hd-gray-950`
- `--hd-success-50` to `--hd-success-950`
- `--hd-warning-50` to `--hd-warning-950`
- `--hd-danger-50` to `--hd-danger-950`
- `--hd-info-50` to `--hd-info-950`

### Typography Scale

#### Font Sizes
```css
--hd-text-xs: 0.75rem;      /* 12px */
--hd-text-sm: 0.875rem;     /* 14px */
--hd-text-base: 1rem;       /* 16px */
--hd-text-lg: 1.125rem;     /* 18px */
--hd-text-xl: 1.25rem;      /* 20px */
--hd-text-2xl: 1.5rem;      /* 24px */
--hd-text-3xl: 1.875rem;    /* 30px */
--hd-text-4xl: 2.25rem;     /* 36px */
--hd-text-5xl: 3rem;        /* 48px */
--hd-text-6xl: 3.75rem;     /* 60px */
```

#### Font Weights
```css
--hd-font-thin: 100;
--hd-font-light: 300;
--hd-font-normal: 400;
--hd-font-medium: 500;
--hd-font-semibold: 600;
--hd-font-bold: 700;
--hd-font-extrabold: 800;
--hd-font-black: 900;
```

### Spacing Scale
```css
--hd-space-1: 0.25rem;      /* 4px */
--hd-space-2: 0.5rem;       /* 8px */
--hd-space-3: 0.75rem;      /* 12px */
--hd-space-4: 1rem;         /* 16px */
--hd-space-5: 1.25rem;      /* 20px */
--hd-space-6: 1.5rem;       /* 24px */
--hd-space-8: 2rem;         /* 32px */
--hd-space-10: 2.5rem;      /* 40px */
--hd-space-12: 3rem;        /* 48px */
--hd-space-16: 4rem;        /* 64px */
--hd-space-20: 5rem;        /* 80px */
--hd-space-24: 6rem;        /* 96px */
```

## Typography Classes

### Headings
```html
<h1 class="hd-heading-1">Main Title</h1>
<h2 class="hd-heading-2">Section Title</h2>
<h3 class="hd-heading-3">Subsection Title</h3>
<h4 class="hd-heading-4">Card Title</h4>
<h5 class="hd-heading-5">Small Title</h5>
<h6 class="hd-heading-6">Micro Title</h6>
```

### Body Text
```html
<p class="hd-body-large">Large body text</p>
<p class="hd-body">Regular body text</p>
<p class="hd-body-small">Small body text</p>
<p class="hd-caption">Caption text</p>
```

## Component Classes

### Cards
```html
<!-- Basic card -->
<div class="hd-card">
  <div class="hd-card-header">
    <h3 class="hd-card-title">Card Title</h3>
  </div>
  <div class="hd-card-content">
    Card content goes here
  </div>
  <div class="hd-card-footer">
    Card footer
  </div>
</div>

<!-- Hoverable card -->
<div class="hd-card hd-card-hover">
  Content
</div>
```

### Buttons
```html
<!-- Primary button -->
<button class="hd-btn hd-btn-primary">Primary Action</button>

<!-- Secondary button -->
<button class="hd-btn hd-btn-secondary">Secondary Action</button>

<!-- Success button -->
<button class="hd-btn hd-btn-success">Success Action</button>

<!-- Warning button -->
<button class="hd-btn hd-btn-warning">Warning Action</button>

<!-- Danger button -->
<button class="hd-btn hd-btn-danger">Danger Action</button>

<!-- Button sizes -->
<button class="hd-btn hd-btn-primary hd-btn-xs">Extra Small</button>
<button class="hd-btn hd-btn-primary hd-btn-sm">Small</button>
<button class="hd-btn hd-btn-primary">Default</button>
<button class="hd-btn hd-btn-primary hd-btn-lg">Large</button>
<button class="hd-btn hd-btn-primary hd-btn-xl">Extra Large</button>
```

### Form Elements
```html
<!-- Form group -->
<div class="hd-form-group">
  <label class="hd-form-label required">Field Label</label>
  <input type="text" class="hd-input" placeholder="Enter value">
  <div class="hd-form-error">Error message</div>
  <div class="hd-form-help">Help text</div>
</div>

<!-- Enhanced form elements -->
<input type="text" class="hd-input form-enhanced">
<textarea class="hd-input hd-form-textarea-enhanced"></textarea>
<select class="hd-input hd-form-select-enhanced">
  <option>Option 1</option>
</select>
```

### Status Indicators
```html
<span class="hd-status hd-status-success">Success</span>
<span class="hd-status hd-status-warning">Warning</span>
<span class="hd-status hd-status-danger">Danger</span>
<span class="hd-status hd-status-info">Info</span>
```

### Navigation
```html
<nav class="hd-nav">
  <a href="#" class="hd-nav-item active">Dashboard</a>
  <a href="#" class="hd-nav-item">Orders</a>
  <a href="#" class="hd-nav-item">Customers</a>
</nav>
```

## Layout System

### Containers
```html
<div class="hd-container">Default container</div>
<div class="hd-container hd-container-sm">Small container</div>
<div class="hd-container hd-container-lg">Large container</div>
<div class="hd-container hd-container-xl">Extra large container</div>
```

### Grid System
```html
<div class="hd-grid hd-grid-cols-3 hd-gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Responsive grid -->
<div class="hd-grid hd-grid-cols-1 md:hd-grid-cols-2 lg:hd-grid-cols-3">
  <div>Responsive item</div>
</div>
```

### Flexbox
```html
<div class="hd-flex hd-items-center hd-justify-between hd-gap-4">
  <div>Left content</div>
  <div>Right content</div>
</div>
```

## Page Layout Components

### Application Layout
```html
<div class="hd-app-layout">
  <!-- Sidebar -->
  <aside class="hd-sidebar">
    <div class="hd-sidebar-header">
      <a href="#" class="hd-sidebar-logo">
        <div class="hd-sidebar-logo-icon">HD</div>
        <span>Holland Dairy</span>
      </a>
    </div>
    <div class="hd-sidebar-content">
      <nav class="hd-sidebar-nav">
        <div class="hd-sidebar-nav-section">
          <h3 class="hd-sidebar-nav-title">Main</h3>
          <a href="#" class="hd-sidebar-nav-item active">
            <span class="hd-sidebar-nav-icon">📊</span>
            <span class="hd-sidebar-nav-text">Dashboard</span>
          </a>
        </div>
      </nav>
    </div>
  </aside>

  <!-- Main content -->
  <main class="hd-main-content">
    <!-- Topbar -->
    <header class="hd-topbar">
      <div class="hd-topbar-left">
        <button class="hd-topbar-toggle">☰</button>
        <nav class="hd-topbar-breadcrumb">
          <a href="#" class="hd-topbar-breadcrumb-item">Home</a>
          <span class="hd-topbar-breadcrumb-separator">/</span>
          <span class="hd-topbar-breadcrumb-item active">Dashboard</span>
        </nav>
      </div>
      <div class="hd-topbar-right">
        <div class="hd-topbar-search">
          <input type="text" class="hd-topbar-search-input" placeholder="Search...">
          <span class="hd-topbar-search-icon">🔍</span>
        </div>
        <div class="hd-topbar-actions">
          <button class="hd-topbar-action">🔔</button>
        </div>
        <div class="hd-topbar-user">
          <div class="hd-topbar-user-avatar">JD</div>
          <div class="hd-topbar-user-info">
            <div class="hd-topbar-user-name">John Doe</div>
            <div class="hd-topbar-user-role">Admin</div>
          </div>
        </div>
      </div>
    </header>

    <!-- Page content -->
    <div class="hd-page-content">
      <div class="hd-page-header">
        <h1 class="hd-page-title">
          <div class="hd-page-title-icon">📊</div>
          Dashboard
        </h1>
        <p class="hd-page-description">Welcome to your dashboard</p>
        <div class="hd-page-actions">
          <button class="hd-btn hd-btn-primary">New Action</button>
        </div>
      </div>
      
      <!-- Page content goes here -->
    </div>
  </main>
</div>
```

## Page-Specific Patterns

### Dashboard Page
```html
<div class="hd-dashboard-container">
  <div class="hd-dashboard-header">
    <h1 class="hd-dashboard-title">Dashboard</h1>
    <p class="hd-dashboard-subtitle">Overview of your business</p>
  </div>
  
  <div class="hd-dashboard-kpi-grid">
    <div class="hd-dashboard-kpi-card revenue">
      <div class="hd-dashboard-kpi-content">
        <div class="hd-dashboard-kpi-icon">💰</div>
        <div class="hd-dashboard-kpi-info">
          <div class="hd-dashboard-kpi-label">Total Revenue</div>
          <div class="hd-dashboard-kpi-value">$125,430</div>
          <div class="hd-dashboard-kpi-change positive">+12.5%</div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### List Page
```html
<div class="hd-list-container">
  <div class="hd-list-header">
    <div class="hd-list-header-content">
      <div class="hd-list-header-icon">📋</div>
      <div class="hd-list-header-info">
        <h1>Orders</h1>
        <p>Manage your orders</p>
      </div>
    </div>
    <div class="hd-list-actions">
      <button class="hd-btn hd-btn-primary">New Order</button>
    </div>
  </div>
  
  <div class="hd-list-filters">
    <div class="hd-list-filters-grid">
      <div class="hd-list-search">
        <input type="text" class="hd-list-search-input" placeholder="Search orders...">
        <span class="hd-list-search-icon">🔍</span>
      </div>
      <select class="hd-input">
        <option>All Status</option>
      </select>
    </div>
  </div>
  
  <div class="hd-list-table-container">
    <table class="hd-list-table">
      <!-- Table content -->
    </table>
  </div>
</div>
```

### Form Page
```html
<div class="hd-form-container">
  <div class="hd-form-header">
    <h1 class="hd-page-title">New Order</h1>
    <p class="hd-page-description">Create a new order</p>
  </div>
  
  <div class="hd-form-layout">
    <div class="hd-form-main">
      <div class="hd-form-section">
        <div class="hd-form-section-header">
          <div class="hd-form-section-icon">📝</div>
          <div>
            <h3 class="hd-form-section-title">Order Details</h3>
            <p class="hd-form-section-description">Basic order information</p>
          </div>
        </div>
        
        <div class="hd-form-grid">
          <div class="hd-form-group-enhanced">
            <label class="hd-form-label-enhanced required">Customer</label>
            <input type="text" class="hd-form-input-enhanced">
          </div>
        </div>
      </div>
      
      <div class="hd-form-actions">
        <button class="hd-btn hd-btn-secondary">Cancel</button>
        <button class="hd-btn hd-btn-primary">Save Order</button>
      </div>
    </div>
    
    <div class="hd-form-sidebar">
      <div class="hd-form-summary">
        <div class="hd-form-summary-header">
          <div class="hd-form-summary-icon">📊</div>
          <h3 class="hd-form-summary-title">Order Summary</h3>
        </div>
        <!-- Summary content -->
      </div>
    </div>
  </div>
</div>
```

## Utility Classes

### Spacing
```html
<!-- Padding -->
<div class="hd-p-4">Padding all sides</div>
<div class="hd-p-6">More padding</div>

<!-- Margin -->
<div class="hd-m-4">Margin all sides</div>
<div class="hd-m-6">More margin</div>

<!-- Gap -->
<div class="hd-flex hd-gap-4">Flex with gap</div>
```

### Colors
```html
<div class="hd-text-primary">Primary text</div>
<div class="hd-text-secondary">Secondary text</div>
<div class="hd-text-success">Success text</div>
<div class="hd-bg-primary">Primary background</div>
```

### Borders and Shadows
```html
<div class="hd-border hd-rounded-lg">Bordered element</div>
<div class="hd-shadow-md hd-rounded-xl">Element with shadow</div>
```

### Interactive Effects
```html
<div class="hd-hover-lift">Lifts on hover</div>
<div class="hd-hover-scale">Scales on hover</div>
<div class="hd-transition-all">Smooth transitions</div>
```

## Dark Mode Support

The design system automatically supports dark mode through CSS custom properties. Dark mode classes are applied automatically when the `dark` class is present on the `html` or `body` element.

```javascript
// Toggle dark mode
document.documentElement.classList.toggle('dark');
```

## Responsive Design

The system includes responsive utilities and breakpoints:

- Mobile: `max-width: 640px`
- Tablet: `max-width: 768px`
- Desktop: `max-width: 1024px`
- Large Desktop: `min-width: 1024px`

## Best Practices

### 1. Use Design Tokens
Always use CSS custom properties instead of hardcoded values:
```css
/* Good */
color: var(--hd-primary-600);
padding: var(--hd-space-4);

/* Bad */
color: #2563eb;
padding: 16px;
```

### 2. Follow Component Patterns
Use the predefined component classes for consistency:
```html
<!-- Good -->
<button class="hd-btn hd-btn-primary">Action</button>

<!-- Bad -->
<button style="background: blue; padding: 8px;">Action</button>
```

### 3. Maintain Hierarchy
Use the typography scale to maintain visual hierarchy:
```html
<h1 class="hd-heading-1">Main Title</h1>
<h2 class="hd-heading-2">Section Title</h2>
<p class="hd-body">Body text</p>
<p class="hd-body-small">Supporting text</p>
```

### 4. Responsive First
Always consider mobile-first responsive design:
```html
<div class="hd-grid hd-grid-cols-1 md:hd-grid-cols-2 lg:hd-grid-cols-3">
  <!-- Responsive grid items -->
</div>
```

### 5. Accessibility
Use semantic HTML and proper focus states:
```html
<button class="hd-btn hd-btn-primary hd-focus-visible">
  Accessible Button
</button>
```

## Migration Guide

### From Legacy Classes
Replace old classes with new unified system classes:

```html
<!-- Old -->
<div class="enhanced-card">
<button class="btn-enhanced">

<!-- New -->
<div class="hd-card">
<button class="hd-btn hd-btn-primary">
```

### Component Updates
Update existing components to use the new design system classes while maintaining functionality.

## Performance Considerations

- The unified design system is optimized for performance
- CSS custom properties enable efficient theming
- Minimal specificity conflicts
- Tree-shakable utility classes
- Optimized for modern browsers with fallbacks

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Conclusion

This unified design system provides a solid foundation for consistent, maintainable, and scalable styling across the Holland Dairy ERP application. By following these guidelines and using the provided classes, developers can ensure visual consistency while maintaining flexibility for custom requirements.