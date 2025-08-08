# perplex-ui

A modern design system and component library for perplex products.

## Features

- 🎨 **Design Tokens** - Comprehensive theme system with light/dark mode support
- 🧩 **React Components** - Built with Radix UI primitives for accessibility  
- 💅 **Styling** - Type-safe CSS-in-JS with vanilla-extract
- 📚 **Storybook** - Interactive component documentation
- ⚡ **Fast Builds** - Powered by rspack for lightning-fast development
- 📦 **Publishable** - Ready for GitHub packages distribution

## Quick Start

Install dependencies:

```bash
pnpm install
```

Start Storybook:

```bash
pnpm storybook
```

Build the library:

```bash
pnpm build
```

## Development

Run type checking:

```bash
pnpm typecheck
```

Format and lint code:

```bash
pnpm check
```

## Components

### Button

A versatile button component with multiple variants:

- **Variants**: Primary, Secondary, Outline, Ghost, Destructive
- **Sizes**: Small, Medium, Large
- **Features**: Full-width option, disabled state, polymorphic (asChild)

```tsx
import { Button } from 'perplex-ui'

<Button variant="primary" size="md">
  Click me
</Button>
```

## Tech Stack

- **React 19.1** - Latest React with modern features
- **TypeScript 5.9** - Type-safe development
- **Storybook 9** - Component documentation and development
- **vanilla-extract 1.17** - Type-safe CSS-in-JS
- **Radix UI** - Accessible component primitives
- **rspack** - Fast build tooling
- **pnpm** - Efficient package management

## Publishing

The package is automatically published to GitHub packages on main branch commits via GitHub Actions.

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and type checking
4. Create a pull request
