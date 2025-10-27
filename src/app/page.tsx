"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Sparkles, Crown, Waves, ChefHat, Bell, Star, Trophy, Users, Calendar } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          logoSrc="https://images.pexels.com/photos/15129218/pexels-photo-15129218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          logoAlt="Elegant golden chandelier in a richly decorated interior with intricate designs and luxury aesthetics."
          brandName="The Grand Palace"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Experience Luxury Beyond Compare"
          description="Indulge in world-class accommodations, exceptional service, and unforgettable moments at The Grand Palace Hotel"
          tag="5-Star Luxury"
          tagIcon={Award}
          imageSrc="https://images.pexels.com/photos/14012107/pexels-photo-14012107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="A grand hotel entrance with a neoclassical facade and statue, showcasing luxury architecture."
          buttons={[
            {
              text: "Book Your Stay",
              href: "contact"
            },
            {
              text: "Explore Suites",
              href: "feature"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="For over three decades, The Grand Palace has redefined luxury hospitality, creating extraordinary experiences for discerning travelers from around the world."
          buttons={[
            {
              text: "Our Story",
              href: "about"
            },
            {
              text: "Awards & Recognition",
              href: "metric"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Exceptional Amenities"
          description="Discover the finest facilities and services designed for your ultimate comfort and pleasure"
          tag="Luxury Amenities"
          tagIcon={Sparkles}
          features={[
            {
              title: "Presidential Suites",
              description: "Spacious luxury suites with panoramic city views, private balconies, and premium furnishings",
              icon: Crown,
              button: {
                text: "View Suites",
                href: "feature"
              }
            },
            {
              title: "World-Class Spa",
              description: "Rejuvenate your body and soul with our award-winning spa treatments and wellness programs",
              icon: Waves,
              button: {
                text: "Book Treatment",
                href: "contact"
              }
            },
            {
              title: "Fine Dining",
              description: "Savor exquisite cuisine crafted by Michelin-starred chefs in our elegant restaurants",
              icon: ChefHat,
              button: {
                text: "Reserve Table",
                href: "contact"
              }
            },
            {
              title: "Concierge Services",
              description: "Our dedicated concierge team ensures every detail of your stay exceeds expectations",
              icon: Bell,
              button: {
                text: "Learn More",
                href: "team"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Discover why The Grand Palace is the preferred choice for luxury travelers worldwide"
          tag="Guest Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Victoria Sterling",
              role: "CEO",
              company: "Sterling Enterprises",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Confident African American businesswoman smiling inside a modern office space."
            },
            {
              id: "2",
              name: "Marcus Wellington",
              role: "Managing Director",
              company: "Wellington Holdings",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/12885861/pexels-photo-12885861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Confident businessman in suit shaking hands at office desk, symbolizing successful partnership."
            },
            {
              id: "3",
              name: "Isabella Hartwell",
              role: "Art Curator",
              company: "Metropolitan Gallery",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3220256/pexels-photo-3220256.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "A stylish woman in lace gloves and hat peers through an airplane window with a serene expression."
            },
            {
              id: "4",
              name: "Alexander & Diana Ross",
              role: "Travel Enthusiasts",
              company: "International Jet Set",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/9520959/pexels-photo-9520959.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Profile of an elegant woman sitting in the back seat of a luxury car, looking thoughtful."
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardTwo
          title="Excellence in Numbers"
          description="Our commitment to luxury hospitality reflected in guest satisfaction and industry recognition"
          tag="Achievements"
          tagIcon={Trophy}
          metrics={[
            {
              id: "1",
              value: "98%",
              description: "Guest Satisfaction Rate"
            },
            {
              id: "2",
              value: "25",
              description: "International Awards Won"
            },
            {
              id: "3",
              value: "30+",
              description: "Years of Excellence"
            },
            {
              id: "4",
              value: "150k+",
              description: "Distinguished Guests Served"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Our Distinguished Team"
          description="Meet the exceptional professionals who make The Grand Palace experience truly remarkable"
          tag="Leadership"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "James Mitchell",
              role: "General Manager",
              imageSrc: "https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of James Mitchell, General Manager"
            },
            {
              id: "2",
              name: "Elena Rodriguez",
              role: "Chief Concierge",
              imageSrc: "https://images.pexels.com/photos/5378708/pexels-photo-5378708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Elena Rodriguez, Chief Concierge"
            },
            {
              id: "3",
              name: "Philippe Dubois",
              role: "Executive Chef",
              imageSrc: "https://images.pexels.com/photos/6937472/pexels-photo-6937472.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Philippe Dubois, Executive Chef"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          title="Book Your Luxury Experience"
          description="Reserve your stay at The Grand Palace and discover the pinnacle of hospitality excellence. Our reservations team is ready to create your perfect getaway."
          tagIcon={Calendar}
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Elegant lobby with comfortable sofas, large windows, and natural light enhancing the indoor ambiance."
          mediaPosition="right"
          inputPlaceholder="Enter your email address"
          buttonText="Request Reservation"
          termsText="By submitting your information, you agree to our privacy policy and booking terms. We respect your privacy and will only contact you regarding your reservation."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Hotel",
              items: [
                {
                  label: "Accommodations",
                  href: "feature"
                },
                {
                  label: "Dining",
                  href: "feature"
                },
                {
                  label: "Spa & Wellness",
                  href: "feature"
                },
                {
                  label: "Events",
                  href: "contact"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Concierge",
                  href: "team"
                },
                {
                  label: "Room Service",
                  href: "contact"
                },
                {
                  label: "Valet Parking",
                  href: "contact"
                },
                {
                  label: "Business Center",
                  href: "contact"
                }
              ]
            },
            {
              title: "About",
              items: [
                {
                  label: "Our Story",
                  href: "about"
                },
                {
                  label: "Awards",
                  href: "metric"
                },
                {
                  label: "Careers",
                  href: "contact"
                },
                {
                  label: "Press",
                  href: "contact"
                }
              ]
            }
          ]}
          logoSrc="https://images.pexels.com/photos/15129218/pexels-photo-15129218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          copyrightText="© 2025 | The Grand Palace Hotel"
        />
      </div>
    </ThemeProvider>
  );
}