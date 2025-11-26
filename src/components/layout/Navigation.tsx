'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, TrendingUp, Shield, Zap } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'FinTechPro',
  brandTagline: 'Smart Finance Solutions',
  navItems: [
    { label: 'Home', href: '#hero', icon: 'TrendingUp' },
    { label: 'Solutions', href: '/solutions', icon: 'Shield' },
    { label: 'About', href: '/about', icon: 'Zap' },
  ],
  ctaText: 'Get Started',
  ctaHref: '/signup',
  mobileMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
    setIsOpen(false);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      TrendingUp: TrendingUp,
      Shield: Shield,
      Zap: Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || TrendingUp;
    return <IconComponent className="h-4 w-4" />;
  };

  return (
    <section id="navigation">
      <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center space-x-2">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleNavClick('#hero')}
                  data-editable="brandName"
                >
                  {config.brandName}
                </span>
                <span
                  className="text-xs text-muted-foreground hidden sm:block"
                  data-editable="brandTagline"
                >
                  {config.brandTagline}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {config.navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavClick(item.href)}
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-200 group"
                  data-editable-href={`navItems[${idx}].href`}
                  data-href={item.href}
                >
                  <span className="group-hover:text-primary transition-colors">
                    {getIcon(item.icon)}
                  </span>
                  <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                onClick={handleCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:bg-accent hover:text-accent-foreground"
                    aria-label={config.mobileMenuLabel}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-card text-card-foreground w-80">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-2">
                      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                        <TrendingUp className="h-5 w-5" />
                      </div>
                      <span className="text-lg font-bold" data-editable="brandName">
                        {config.brandName}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Navigation Items */}
                  <div className="flex flex-col space-y-4 mb-8">
                    {config.navItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href)}
                        className="flex items-center space-x-3 text-left p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors group"
                        data-editable-href={`navItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span className="text-primary group-hover:text-accent-foreground">
                          {getIcon(item.icon)}
                        </span>
                        <span
                          className="text-base font-medium"
                          data-editable={`navItems[${idx}].label`}
                        >
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Mobile CTA */}
                  <div className="border-t border-border pt-6">
                    <Button
                      onClick={handleCtaClick}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
