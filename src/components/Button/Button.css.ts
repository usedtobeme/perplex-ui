import { recipe } from '@vanilla-extract/recipes';
import { vars } from '../../styles/tokens.css';

export const buttonStyles = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: vars.borderRadius.md,
    fontSize: vars.fontSize.base,
    fontWeight: vars.fontWeight.medium,
    transition: 'all 150ms ease',
    cursor: 'pointer',
    border: '1px solid transparent',
    textDecoration: 'none',
    outline: 'none',
    userSelect: 'none',

    ':focus-visible': {
      outline: `2px solid ${vars.color.primary}`,
      outlineOffset: '2px',
    },

    ':disabled': {
      opacity: '0.5',
      cursor: 'not-allowed',
    },
  },

  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.primary,
        color: vars.color.background,
        ':hover': {
          backgroundColor: vars.color.primaryHover,
        },
      },
      secondary: {
        backgroundColor: vars.color.muted,
        color: vars.color.foreground,
        border: `1px solid ${vars.color.border}`,
        ':hover': {
          backgroundColor: vars.color.secondary,
          color: vars.color.background,
        },
      },
      outline: {
        backgroundColor: 'transparent',
        color: vars.color.primary,
        border: `1px solid ${vars.color.primary}`,
        ':hover': {
          backgroundColor: vars.color.primary,
          color: vars.color.background,
        },
      },
      ghost: {
        backgroundColor: 'transparent',
        color: vars.color.foreground,
        ':hover': {
          backgroundColor: vars.color.muted,
        },
      },
      destructive: {
        backgroundColor: vars.color.destructive,
        color: vars.color.background,
        ':hover': {
          backgroundColor: vars.color.destructiveHover,
        },
      },
    },

    size: {
      sm: {
        height: '2rem',
        paddingLeft: vars.spacing.sm,
        paddingRight: vars.spacing.sm,
        fontSize: vars.fontSize.sm,
      },
      md: {
        height: '2.5rem',
        paddingLeft: vars.spacing.md,
        paddingRight: vars.spacing.md,
        fontSize: vars.fontSize.base,
      },
      lg: {
        height: '3rem',
        paddingLeft: vars.spacing.lg,
        paddingRight: vars.spacing.lg,
        fontSize: vars.fontSize.lg,
      },
    },

    fullWidth: {
      true: {
        width: '100%',
      },
    },
  },

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});
