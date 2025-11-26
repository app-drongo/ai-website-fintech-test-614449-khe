'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, TrendingUp, Zap, Users, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState, useEffect } from 'react';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Gen Technology',
  subheadline:
    'Empowering businesses and individuals with cutting-edge fintech solutions that streamline payments, enhance security, and accelerate growth in the digital economy.',
  description:
    'Join thousands of forward-thinking companies leveraging our AI-powered platform to revolutionize their financial operations, reduce costs by up to 40%, and unlock new revenue streams.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: ['Real-time Analytics', 'Bank-grade Security', 'API Integration', '24/7 Support'],
  statsLabel: 'Trusted by 10,000+ companies worldwide',
  linkedinHref: 'https://linkedin.com/company/fintech',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  const dynamicColors = ['bg-primary', 'bg-accent', 'bg-secondary', 'bg-muted'];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentColorIndex(prev => (prev + 1) % dynamicColors.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleLinkedinClick = () => {
    if (typeof window !== 'undefined') {
      window.open(config.linkedinHref, '_blank');
    }
  };

  const featureIcons = [TrendingUp, Shield, Zap, Users];

  return (
    <section id="hero" className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
            {/* Left Column - Content */}
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="space-y-6">
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                >
                  <span data-editable="statsLabel">{config.statsLabel}</span>
                </Badge>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span data-editable="headline">{config.headline}</span>
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  <span data-editable="subheadline">{config.subheadline}</span>
                </p>

                <p className="text-base text-muted-foreground">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {config.features.map((feature, idx) => {
                  const Icon = featureIcons[idx];
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:bg-accent/50 transition-colors"
                    >
                      <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                      <span
                        className="text-sm font-medium text-card-foreground"
                        data-editable={`features[${idx}]`}
                      >
                        {feature}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column - Visual Element */}
            <div
              className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <Card className="bg-card border-border shadow-2xl">
                <CardContent className="p-8">
                  <div
                    className={`w-full h-64 sm:h-80 lg:h-96 rounded-lg transition-all duration-1000 ${dynamicColors[currentColorIndex]} opacity-20 relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <TrendingUp className="h-16 w-16 text-primary mx-auto animate-pulse" />
                        <div className="space-y-2">
                          <div className="h-4 bg-primary/40 rounded w-32 mx-auto" />
                          <div className="h-3 bg-accent/40 rounded w-24 mx-auto" />
                          <div className="h-3 bg-secondary/40 rounded w-28 mx-auto" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 FinTech Solutions. All rights reserved.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLinkedinClick}
              data-editable-href="linkedinHref"
              data-href={config.linkedinHref}
              className="hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4 mr-2" />
              Follow us
            </Button>
          </div>
        </div>
      </footer>
    </section>
  );
}
