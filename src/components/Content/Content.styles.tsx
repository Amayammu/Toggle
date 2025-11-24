// cspell:ignore thememode
import { styled } from '@mui/material/styles';
import { Box, Card, Typography } from '@mui/material';
import { ThemedProps } from '../../types/theme.types';
import { colors, shadows, transitions, spacing, gradients } from '../../theme/theme.config';

export const StyledContainer = styled(Box)<ThemedProps>(({ thememode }) => ({
  minHeight: 'calc(100vh - 64px)',
  backgroundColor: thememode === 'light' ? colors.light.background : colors.dark.background,
  padding: '48px 24px',
  transition: transitions.backgroundColor,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '32px',
}));

export const StyledCard = styled(Card)<ThemedProps>(({ thememode }) => ({
  backgroundColor: thememode === 'light' ? colors.light.surface : colors.dark.surface,
  color: thememode === 'light' ? colors.light.text.primary : colors.dark.text.primary,
  maxWidth: '800px',
  width: '100%',
  padding: '32px',
  borderRadius: spacing.borderRadius.large,
  boxShadow: thememode === 'light' ? shadows.light.medium : shadows.dark.medium,
  transition: transitions.all,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: thememode === 'light' ? shadows.light.large : shadows.dark.large,
  },
}));

export const StyledHeading = styled(Typography)<ThemedProps>(({ thememode }) => ({
  color: thememode === 'light' ? colors.light.primary : colors.dark.primary,
  fontWeight: 600,
  marginBottom: '16px',
  fontSize: '2rem',
}));

export const StyledParagraph = styled(Typography)<ThemedProps>(({ thememode }) => ({
  color: thememode === 'light' ? colors.light.text.secondary : colors.dark.text.secondary,
  lineHeight: 1.8,
  fontSize: '1.1rem',
  marginBottom: '12px',
}));

export const StyledFeatureList = styled(Box)<ThemedProps>(({ thememode }) => ({
  backgroundColor: thememode === 'light' ? colors.light.primaryLighter : colors.dark.primaryLighter,
  padding: '24px',
  borderRadius: spacing.borderRadius.medium,
  marginTop: '24px',
  border: `2px solid ${thememode === 'light' ? colors.light.primary : colors.dark.border}`,
}));

export const StyledFeatureItem = styled(Typography)<ThemedProps>(({ thememode }) => ({
  color: thememode === 'light' ? colors.light.text.tertiary : colors.dark.primaryLight,
  padding: '8px 0',
  fontSize: '1rem',
  fontWeight: 500,
  '&::before': {
    content: '"✓ "',
    marginRight: '8px',
    color: thememode === 'light' ? colors.light.primary : colors.dark.secondary,
    fontWeight: 700,
  },
}));

export const StyledImageContainer = styled(Box)<ThemedProps>(({ thememode }) => ({
  position: 'relative',
  width: '100%',
  height: '300px',
  borderRadius: spacing.borderRadius.large,
  overflow: 'hidden',
  marginBottom: '24px',
  boxShadow: thememode === 'light' ? shadows.light.medium : shadows.dark.medium,
}));

export const StyledImage = styled('img')<ThemedProps>(({ thememode }) => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: transitions.transform,
  filter: thememode === 'light' ? 'brightness(1)' : 'brightness(0.8)',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

export const StyledHighlight = styled('span')<ThemedProps>(({ thememode }) => ({
  color: thememode === 'light' ? colors.light.primary : colors.dark.secondary,
  fontWeight: 600,
  background: thememode === 'light' 
    ? gradients.light.highlight(colors.light.primaryLighter, colors.light.primaryLight)
    : gradients.dark.highlight,
  padding: '2px 6px',
  borderRadius: spacing.borderRadius.small,
}));

