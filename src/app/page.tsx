"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Calendar, Heart, ShieldCheck, ShoppingBag, Sparkles, Star, Tag, Truck, Users, Wrench, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/bike-club-logo-template_23-2148631163.jpg"
      logoAlt="MDB Cycle Mart Logo"
      brandName="MDB Cycle Mart"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="Your Ultimate Destination for Cycling Excellence"
      description="Discover a wide range of high-quality bikes, parts, and accessories for every rider. From daily commutes to adventurous trails, MDB Cycle Mart has everything you need to fuel your passion for cycling."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-cyclist-woman-outdors_23-2149647387.jpg",
          alt: "Happy Cyclist",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-mechanic_1170-2408.jpg",
          alt: "Male Cyclist",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-woman-bicycle_23-2148232132.jpg",
          alt: "Road Cyclist",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-cool-old-woman-with-motorcycle_23-2150742841.jpg",
          alt: "Experienced Cyclist",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-man-city-looking-away_197531-33448.jpg",
          alt: "Urban Cyclist",
        },
      ]}
      avatarText="Join over 5,000 happy riders!"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Quality Assured",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Expert Technicians",
          icon: Wrench,
        },
        {
          type: "text-icon",
          text: "Nationwide Delivery",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "Best Prices",
          icon: Tag,
        },
        {
          type: "text-icon",
          text: "Community Loved",
          icon: Heart,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="About MDB Cycle Mart"
      description={[
        "MDB Cycle Mart is your premier source for affordable bike parts and exceptional cycling services in Kenya. We are passionate about cycling and committed to providing the best products and expert advice to our community.",
        "Our mission is to make quality cycling accessible to everyone, offering the latest models and comprehensive support for all your biking adventures.",
      ]}
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Wide Selection",
          description: "Explore an extensive inventory of bikes, parts, and accessories from leading brands.",
          imageSrc: "http://img.b2bpic.net/free-photo/diligent-hardworking-man-checkered-shirt-is-working-with-bicycles-busy-warehouse_613910-21375.jpg",
          imageAlt: "Wide selection of bike parts",
          buttonIcon: "Package",
        },
        {
          title: "Expert Servicing",
          description: "Our certified technicians provide top-notch maintenance and repair services.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-bearded-man-glasses-is-standing-near-fixed-bicycle-his-own-workshop_613910-21427.jpg",
          imageAlt: "Bike mechanic at work",
          buttonIcon: "Wrench",
        },
        {
          title: "Affordable Prices",
          description: "Get the best value for your money with competitive pricing on all products.",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-examining-bicycle-wheel_1170-2563.jpg",
          imageAlt: "Affordable prices tag",
          buttonIcon: "Tag",
        },
        {
          title: "Nationwide Delivery",
          description: "Enjoy convenient country-wide shipping to your doorstep.",
          imageSrc: "http://img.b2bpic.net/free-photo/courier-chatting-with-customer-online-after-delivering-wrong-food-order-bicycle-rider-wearing-protective-gear-thermic-backpack-holding-takeaway-meal-isolated-orange-studio-background_482257-65455.jpg",
          imageAlt: "Delivery truck for bike parts",
          buttonIcon: "Truck",
        },
        {
          title: "Quality Guarantee",
          description: "Every product is vetted for quality and durability, ensuring a superior riding experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-doing-reparation_23-2148932624.jpg",
          imageAlt: "Quality control check",
          buttonIcon: "Award",
        },
        {
          title: "Expert Support",
          description: "Our knowledgeable team is always ready to offer advice and support.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-bearded-cyclist-activewear-showing-thumb-up-camera-front-view-male-biker_7502-10198.jpg",
          imageAlt: "Customer support desk",
          buttonIcon: "LifeBuoy",
        },
      ]}
      title="Why Choose MDB Cycle Mart?"
      description="We're more than just a bike shop. We're your trusted partner in cycling, offering unmatched quality and service."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Wheeltop",
          name: "EDS OX Wireless Electronic Derailleur",
          price: "KSh48,500.00",
          rating: 5,
          reviewCount: "25",
          imageSrc: "http://img.b2bpic.net/free-photo/bike-creation-workshop_23-2148866653.jpg",
          imageAlt: "Wheeltop EDS OX Wireless Electronic Derailleur",
        },
        {
          id: "p2",
          brand: "Rockbros",
          name: "Kids Bicycle Carrier Seat",
          price: "KSh7,500.00",
          rating: 4,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/mom-with-child-traveling-using-sustainable-mobility_23-2149292708.jpg",
          imageAlt: "Rockbros Kids Bicycle Carrier Seat",
        },
        {
          id: "p3",
          brand: "Rockbros",
          name: "Disc Brake Cleaner & Noise Reduction Gel",
          price: "KSh2,500.00",
          rating: 5,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-holding-e-scooter-handles_23-2148225841.jpg",
          imageAlt: "Rockbros Disc Brake Cleaner",
        },
        {
          id: "p4",
          brand: "Muc-Off",
          name: "Tubeless Sealant – 500ml",
          price: "KSh7,500.00",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-repairing-bicycle_23-2148138393.jpg",
          imageAlt: "Muc-Off Tubeless Sealant",
        },
        {
          id: "p5",
          brand: "Rockbros",
          name: "RHL 400 Front Down Mount Light",
          price: "KSh2,500.00",
          rating: 4,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/taillight-bicycle_23-2147874004.jpg",
          imageAlt: "Rockbros RHL 400 Front Light",
        },
        {
          id: "p6",
          brand: "Rockbros",
          name: "380007001 Bicycle Saddle",
          price: "KSh2,500.00",
          rating: 4,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/food-delivery-man-scooter-using-his-smartphone-yellow-jacket-black-gloves-winter_1268-17183.jpg",
          imageAlt: "Rockbros Bicycle Saddle",
        },
        {
          id: "p7",
          brand: "Shimano",
          name: "SLX Groupset (M7100 Series – 12-Speed)",
          price: "KSh48,500.00",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-repairing-bike_23-2148932610.jpg",
          imageAlt: "Shimano SLX Groupset",
        },
        {
          id: "p8",
          brand: "Continental",
          name: "Sprinter Gatorskin Tubular Road Bike Tire 700x25c",
          price: "KSh14,000.00",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/i-know-what-can-be-wrong_329181-8678.jpg",
          imageAlt: "Continental Sprinter Gatorskin Tire",
        },
      ]}
      title="Our Latest Products"
      description="Explore our diverse catalog of high-performance bike parts and accessories. Find everything you need to upgrade your ride."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Entry",
          badgeIcon: Sparkles,
          price: "KSh2,000",
          subtitle: "Essential care for regular riders.",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Brake Adjustment",
            "Gear Adjustment",
            "Safety Check",
            "Tire Pressure Check",
          ],
        },
        {
          id: "advanced",
          badge: "Popular",
          badgeIcon: Star,
          price: "KSh5,000",
          subtitle: "Comprehensive care for optimal performance.",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Includes Basic Tune-up",
            "Drivetrain Clean & Lube",
            "Wheel Truing",
            "Bearing Inspection",
            "Minor Parts Adjustment",
          ],
        },
        {
          id: "premium",
          badge: "Pro",
          badgeIcon: Zap,
          price: "KSh12,000",
          subtitle: "The ultimate package for peak condition.",
          buttons: [
            {
              text: "Book Now",
              href: "#contact",
            },
          ],
          features: [
            "Includes Advanced Service",
            "Full Component Inspection",
            "Cable & Housing Replacement (parts extra)",
            "Suspension Fork Basic Service",
            "Detailed Cleaning",
          ],
        },
      ]}
      title="Service & Maintenance Plans"
      description="Keep your ride in prime condition with our comprehensive service packages tailored for every cyclist."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "5,000+",
          title: "Happy Cyclists",
          description: "Satisfied customers across Kenya who trust us with their rides.",
          icon: Users,
        },
        {
          id: "m2",
          value: "10+",
          title: "Years of Service",
          description: "Dedicated to the cycling community, building trust and expertise.",
          icon: Calendar,
        },
        {
          id: "m3",
          value: "500+",
          title: "Products Available",
          description: "Diverse range of bike parts, accessories, and gear in stock.",
          icon: ShoppingBag,
        },
      ]}
      title="Our Impact"
      description="Proudly serving the cycling community with dedication and expertise."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="MDB Cycle Mart transformed my riding experience. The quality of products and their expert service is unmatched, truly making them the best cycle mart in Kenya!"
      rating={5}
      author="Sarah J., Avid Cyclist"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
          alt: "Sarah J.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-man-smiling_23-2148729669.jpg",
          alt: "David K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/old-woman-confronting-alzheimer-disease_23-2149043724.jpg",
          alt: "Emily R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-remote-worker-listening-music-headphones-while-working-from-home-relaxed-smiling-freelancer-enjoying-himself-typing-computer-stylish-apartment-personal-office-close-up_482257-72766.jpg",
          alt: "Michael T.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-cute-brunette-woman-model-casual-summer-clothes-with-no-makeup-isolated-gray-wall_158538-14689.jpg",
          alt: "Jessica P.",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Shimano",
        "SRAM",
        "Continental",
        "Kenda",
        "Rockbros",
        "Muc-Off",
        "Wheeltop",
        "EXA",
      ]}
      title="Trusted Brands We Carry"
      description="Partnering with the world's leading cycling brands to bring you the best quality and performance."
      speed={40}
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Ready to Ride?"
      description="Our team is here to help you find the perfect gear or get your bike serviced. Contact us today to elevate your cycling experience!"
      buttons={[
        {
          text: "Call Us Now",
          href: "tel:0112064632",
        },
        {
          text: "Email Us",
          href: "mailto:info@mdbcyclemart.com",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/female-cyclist-wearing-helmet-posing-with-bicycle_23-2149749605.jpg"
      imageAlt="Bike shop interior background"
      logoText="MDB Cycle Mart"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Bike Parts",
              href: "#products",
            },
            {
              label: "Gravel & Hybrid Bikes",
              href: "#",
            },
            {
              label: "Mountain Bikes",
              href: "#",
            },
            {
              label: "Road Bikes",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Bike Servicing",
              href: "#pricing",
            },
            {
              label: "Expert Support",
              href: "#",
            },
            {
              label: "Warranty & Returns",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 MDB Cycle Mart. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
