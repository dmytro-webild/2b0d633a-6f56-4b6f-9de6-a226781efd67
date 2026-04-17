"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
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
      navItems={[
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="PrimeCall AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="Scaling Businesses Through AI Integration"
      description="PrimeCall AI helps businesses streamline operations, automate workflows, and boost customer engagement using cutting-edge AI technology."
      kpis={[
        {
          value: "100%",
          label: "Integration Ready",
        },
        {
          value: "24/7",
          label: "System Efficiency",
        },
        {
          value: "Easy",
          label: "Setup Process",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-typing-laptop-sitting-home-with-automation-lighting-system_482257-8729.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg",
          alt: "Digital tablet for online learning",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-watching-business-conference-computer-screen-looking-statistics_482257-125563.jpg",
          alt: "Woman watching business conference",
        },
        {
          src: "http://img.b2bpic.net/free-photo/futuristic-ai-data-visualization_23-2151977857.jpg",
          alt: "Futuristic ai data visualization",
        },
        {
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg",
          alt: "Representation of user experience",
        },
        {
          src: "http://img.b2bpic.net/free-photo/lifestyle-people-office_23-2149173774.jpg",
          alt: "Lifestyle of people in the office",
        },
      ]}
      avatarText="Trusted by 100+ growing companies"
      marqueeItems={[
        {
          type: "text",
          text: "AI-Driven Automation",
        },
        {
          type: "text",
          text: "24/7 Connectivity",
        },
        {
          type: "text",
          text: "Predictive Strategy",
        },
        {
          type: "text",
          text: "Seamless Integration",
        },
        {
          type: "text",
          text: "Operational Efficiency",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About PrimeCall AI"
      title="We Simplify Advanced Technology"
      description="At PrimeCall AI, we specialize in helping businesses integrate AI to solve complex problems and save time. We primarily serve small-to-medium business owners who need to modernize their processes without the headache of building software from scratch."
      subdescription="Whether you need automated communications, smarter data handling, or operational efficiency, we tailor AI solutions to your needs."
      imageSrc="http://img.b2bpic.net/free-photo/middle-aged-man-sitting-table-working-with-laptop_549566-84.jpg"
      mediaAnimation="blur-reveal"
      icon={Zap}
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
          title: "Customer Automation",
          description: "Automated engagement via SMS, triggered only when your customers request services or opt-in.",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-providing-live-chat-support-typing-keyboard-using-ai-chatbot_482257-126204.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-vector/technology-logo-template_23-2150529436.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Predictive Analytics",
          description: "Transform raw business data into actionable growth strategies using our AI models.",
          imageSrc: "http://img.b2bpic.net/free-photo/finger-pressing-digital-graphic_1134-293.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/line-graph-data-analysis-icon_53876-20802.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Workflow Connectivity",
          description: "Seamlessly bridge your existing tools with advanced AI integrations.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/social-network-text-with-networking-application-icons-painted-wall_23-2147841231.jpg",
          buttonText: "Learn More",
        },
      ]}
      title="AI Integration Services"
      description="Key capabilities to help your business grow."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Custom Integration",
        },
        {
          id: "m2",
          value: "90%",
          description: "Time Saved",
        },
        {
          id: "m3",
          value: "24/7",
          description: "AI Engagement",
        },
      ]}
      title="Why PrimeCall AI?"
      description="Tangible results for your business."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          role: "CEO, Local Retail",
          testimonial: "Integrating AI was seamless and our customers love the responsiveness.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-saleswoman-suit-working-office-sitting-front-laptop-businesswoman-preparing_1258-194631.jpg",
        },
        {
          id: "t2",
          name: "James Chen",
          role: "Owner, Service Co.",
          testimonial: "Finally, an AI partner that understands our specific business needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-engineer-solar-panels-plant-reading-documentation_482257-120499.jpg",
        },
        {
          id: "t3",
          name: "Emily Davis",
          role: "Director, Agency",
          testimonial: "Increased our efficiency by 50% in the first quarter alone.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",
        },
        {
          id: "t4",
          name: "Mark Wilson",
          role: "Owner, Consulting",
          testimonial: "Excellent service and deep expertise in AI workflows.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-business-coach-posing-training-room_74855-3026.jpg",
        },
        {
          id: "t5",
          name: "Julia Reed",
          role: "Founder, E-com",
          testimonial: "Their SMS automation strategy was perfect for our customer base.",
          imageSrc: "http://img.b2bpic.net/free-photo/arab-business-professional-monitoring-project-analytics-digital-tablet_482257-90405.jpg",
        },
      ]}
      title="Client Success"
      description="Businesses trusting us to scale."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How does the SMS system work?",
          content: "We only send SMS to customers after they explicitly request services or opt-in, ensuring compliance and positive customer experience.",
        },
        {
          id: "f2",
          title: "Is my data secure?",
          content: "Yes, we prioritize security in every integration, ensuring your data is handled according to industry best practices.",
        },
        {
          id: "f3",
          title: "Can you integrate with my existing software?",
          content: "Absolutely. Our AI solutions are designed to bridge existing systems and workflows.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about our AI integration services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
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
