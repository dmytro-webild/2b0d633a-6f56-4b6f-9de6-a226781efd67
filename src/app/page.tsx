"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import { Zap } from "lucide-react";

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
      navItems={[]}
      brandName="PrimeCall AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain"}}
      title="Scaling Businesses Through AI Integration"
      description="PrimeCall AI helps businesses streamline operations, automate workflows, and boost customer engagement using cutting-edge AI technology."
      kpis={[
        { value: "100%", label: "Integration Ready" },
        { value: "24/7", label: "System Efficiency" },
        { value: "Easy", label: "Setup Process" },
      ]}
      enableKpiAnimation={true}
      buttons={[{ text: "Contact Us", href: "#contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-typing-laptop-sitting-home-with-automation-lighting-system_482257-8729.jpg"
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
          title: "Customer Automation",          description: "Automated engagement via SMS, triggered only when your customers request services or opt-in.",          imageSrc: "http://img.b2bpic.net/free-photo/worker-providing-live-chat-support-typing-keyboard-using-ai-chatbot_482257-126204.jpg",          titleImageSrc: "http://img.b2bpic.net/free-vector/technology-logo-template_23-2150529436.jpg",          buttonText: "Learn More"},
        {
          title: "Predictive Analytics",          description: "Transform raw business data into actionable growth strategies using our AI models.",          imageSrc: "http://img.b2bpic.net/free-photo/finger-pressing-digital-graphic_1134-293.jpg",          titleImageSrc: "http://img.b2bpic.net/free-photo/line-graph-data-analysis-icon_53876-20802.jpg",          buttonText: "Learn More"},
        {
          title: "Workflow Connectivity",          description: "Seamlessly bridge your existing tools with advanced AI integrations.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg",          titleImageSrc: "http://img.b2bpic.net/free-photo/social-network-text-with-networking-application-icons-painted-wall_23-2147841231.jpg",          buttonText: "Learn More"},
      ]}
      title="AI Integration Services"
      description="Key capabilities to help your business grow."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
      text="Ready to integrate AI into your business? Contact us at primecallaillc@gmail.com or call 706-510-9446."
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