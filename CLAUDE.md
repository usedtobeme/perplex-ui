# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a design system and component library for perplex products. The project is currently in its initial setup phase with minimal structure.

## Architecture Notes

- **Design System Focus**: Built as a reusable component library for perplex products
- **Intended Tech Stack**: vanilla-extract for styling, React with Radix primitives for components, colors and icons
- **Package Management**: Intended to use pnpm
- **Build Tool**: Intended to use rspack 
- **Documentation**: Intended to use Storybook (requires special rspack configuration)
- **Distribution**: Intended for publishing via GitHub packages

## Current State

The repository is in initial state with only:
- Basic README.md
- LICENSE file
- Git repository initialized

No package.json, build configuration, or source code exists yet.

## Development Setup Requirements

When setting up this project, you will need to:

1. Initialize pnpm workspace and package.json
2. Configure rspack for building
3. Set up Storybook with rspack integration (requires special configuration)
4. Configure vanilla-extract for CSS-in-JS
5. Set up React and Radix primitives integration
6. Configure GitHub packages publishing

## Key Considerations

- Storybook + rspack integration requires specific configuration due to compatibility considerations
- The design system should be structured for external consumption via GitHub packages
- Component architecture should leverage Radix primitives as foundation
- Styling approach uses vanilla-extract for type-safe CSS-in-JS