"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[{ name: "Privacy Policy", id: "privacy" }]}
      brandName="PrimeCall AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "plain" }}
      title="PrimeCall AI: Smart Business Integration"
      description="PrimeCall AI specializes in bridging your business operations with advanced AI technology. We help businesses optimize workflows and customer engagement by connecting existing systems with custom automation."
      kpis={[
        { value: "Custom", label: "AI Integration" },
        { value: "Targeted", label: "Business Focus" },
        { value: "Reliable", label: "Automation" },
      ]}
      enableKpiAnimation={true}
      buttons={[{ text: "Get Started", href: "#contact" }]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "AI Workflow Automation",          description: "Seamlessly bridge your existing tools with intelligent AI models for operational efficiency.",          imageSrc: "http://img.b2bpic.net/free-photo/worker-providing-live-chat-support-typing-keyboard-using-ai-chatbot_482257-126204.jpg",          titleImageSrc: "http://img.b2bpic.net/free-vector/technology-logo-template_23-2150529436.jpg",          buttonText: "Contact Us"
        },
        {
          title: "Smart Engagement",          description: "Streamline customer outreach with automated SMS, triggered ONLY when customers actively request services or opt-in.",          imageSrc: "http://img.b2bpic.net/free-photo/finger-pressing-digital-graphic_1134-293.jpg",          titleImageSrc: "http://img.b2bpic.net/free-photo/line-graph-data-analysis-icon_53876-20802.jpg",          buttonText: "Learn More"
        },
        {
          title: "Privacy Focused",          description: "Your customers' privacy is our priority. We maintain strict compliance for all automated messaging and data handling.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg",          titleImageSrc: "http://img.b2bpic.net/free-photo/social-network-text-with-networking-application-icons-painted-wall_23-2147841231.jpg",          buttonText: "Review Policy"
        },
      ]}
      title="What We Do"
      description="Tailored AI solutions for modern businesses."
    />
  </div>

  <div id="privacy" data-section="privacy">
    <div style={{ padding: "4rem 2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Privacy Policy</h2>
      <p>At PrimeCall AI, we value your trust. Our automated SMS services are strictly permission-based. Clients' customers receive SMS notifications ONLY after they have explicitly requested services or opted in through our communication channels. We do not engage in unsolicited messaging.</p>
    </div>
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      text="Ready to transform your operations? Get in touch with us at primecallaillc@gmail.com or call 706-510-9446."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="PrimeCall AI"
      copyrightText="© 2025 PrimeCall AI LLC. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}