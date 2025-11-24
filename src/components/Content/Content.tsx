// cspell:ignore thememode
import { useThemeToggle } from '../../hooks/useThemeToggle';
import {
  StyledContainer,
  StyledCard,
  StyledHeading,
  StyledParagraph,
  StyledFeatureList,
  StyledFeatureItem,
  StyledImageContainer,
  StyledImage,
  StyledHighlight,
} from './Content.styles';

export const Content = () => {
  const { theme } = useThemeToggle();

  return (
    <StyledContainer thememode={theme}>
      <StyledCard thememode={theme}>
        <StyledImageContainer thememode={theme}>
          <StyledImage 
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop"
            alt="AI Technology Visualization"
            thememode={theme}
          />
        </StyledImageContainer>
        
        <StyledHeading variant="h2" thememode={theme}>
          The Future of Artificial Intelligence
        </StyledHeading>
        
        <StyledParagraph thememode={theme}>
          Artificial Intelligence is revolutionizing how we interact with technology. 
          From <StyledHighlight thememode={theme}>machine learning algorithms</StyledHighlight> that 
          predict user behavior to <StyledHighlight thememode={theme}>neural networks</StyledHighlight> that 
          power natural language processing, AI is transforming every industry.
        </StyledParagraph>
        
        <StyledParagraph thememode={theme}>
          This application showcases how modern web development practices—like React Context API, 
          custom hooks, and TypeScript—mirror the modular, intelligent design patterns found in 
          AI systems. Just as AI models learn and adapt, our theme system intelligently responds 
          to user preferences.
        </StyledParagraph>

        <StyledFeatureList thememode={theme}>
          <StyledFeatureItem thememode={theme}>
            Machine Learning - Algorithms that learn from data
          </StyledFeatureItem>
          <StyledFeatureItem thememode={theme}>
            Natural Language Processing - Understanding human language
          </StyledFeatureItem>
          <StyledFeatureItem thememode={theme}>
            Computer Vision - AI that can see and interpret images
          </StyledFeatureItem>
          <StyledFeatureItem thememode={theme}>
            Deep Learning - Neural networks with multiple layers
          </StyledFeatureItem>
          <StyledFeatureItem thememode={theme}>
            Reinforcement Learning - Learning through trial and error
          </StyledFeatureItem>
          <StyledFeatureItem thememode={theme}>
            Generative AI - Creating new content from patterns
          </StyledFeatureItem>
        </StyledFeatureList>
      </StyledCard>
    </StyledContainer>
  );
};

