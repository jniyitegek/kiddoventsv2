'use client';

import { useState } from 'react';
import Modal from '@/app/components/ui/Modal'; // Assuming the Modal component is correctly imported
import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(null);

  const openModal = (type) => setModalOpen(type);
  const closeModal = () => setModalOpen(null);

  return (
    <>
      <footer className="relative mt-16 bg-gradient-to-br from-gray-800 to-gray-700 text-white overflow-hidden">
        {/* Top Gradient Separator */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-teal-400 to-yellow-400 bg-[length:400%_400%] animate-[gradientShift_3s_ease_infinite]" />

        <div className="max-w-screen-xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Section 1: Kiddovents Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-['Fredoka_One'] text-teal-400 flex items-center gap-2">
              <i className="fas fa-heart"></i> Kiddovents
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Creating magical moments and unforgettable experiences for kids and families. Where fun begins and memories are made! ✨
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/kiddovents/" className="social-link bg-gradient-to-r from-red-400 to-teal-400 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg transition duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg hover:shadow-red-400/30" title="Follow us on Instagram" target="_blank" rel="noopener noreferrer">
                <Instagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@kiddovents2025" className="social-link bg-gradient-to-r from-red-400 to-teal-400 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg transition duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg hover:shadow-red-400/30" title="Follow us on TikTok" target="_blank" rel="noopener noreferrer">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-['Fredoka_One'] text-teal-400 flex items-center gap-2">
              <i className="fas fa-link"></i> Quick Links
            </h4>
            <ul className="list-none p-0 space-y-3 text-sm">
              <li><a href="#events" className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Events & Ticketing</a></li>
              <li><a href="#create-event" className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Create Event</a></li>
              <li><a href="#store" className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Kids Store</a></li>
              <li><a href="#funzone" className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Fun Zone</a></li>
              <li><a href="#memories" className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Memories & Community</a></li>
            </ul>
          </div>

          {/* Section 3: About Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-['Fredoka_One'] text-teal-400 flex items-center gap-2">
              <i className="fas fa-info-circle"></i> About
            </h4>
            <ul className="list-none p-0 space-y-3 text-sm">
              <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('about'); }} className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>About Us</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('privacy'); }} className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('terms'); }} className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>Terms of Service</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('faq'); }} className="text-gray-300 transition duration-300 hover:text-teal-400 hover:translate-x-1 flex items-center gap-2"><i className="fas fa-caret-right text-teal-500"></i>FAQ</a></li>
            </ul>
          </div>

          {/* Section 4: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-['Fredoka_One'] text-teal-400 flex items-center gap-2">
              <i className="fas fa-envelope"></i> Contact Us
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-gray-300">
                <i className="fas fa-phone text-teal-400 w-5"></i>
                <span>+250 781 610 267</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <i className="fas fa-envelope text-teal-400 w-5"></i>
                <span>kiddovent@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <i className="fas fa-clock text-teal-400 w-5"></i>
                <span>Mon - Sun: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="bg-black/20 p-4 border-t border-white/10 mt-8">
          <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p className="mb-2 md:mb-0 text-center md:text-left">
              &copy; 2025 Kiddovents. All rights reserved. Made with love for kids everywhere!
            </p>
            <div className="flex items-center gap-2">
              <a href="#" onClick={(e) => { e.preventDefault(); openModal('privacy'); }} className="transition hover:text-teal-400">Privacy</a>
              <span className="text-gray-600">•</span>
              <a href="#" onClick={(e) => { e.preventDefault(); openModal('terms'); }} className="transition hover:text-teal-400">Terms</a>
              <span className="text-gray-600">•</span>
              <a href="#" onClick={(e) => { e.preventDefault(); openModal('cookies'); }} className="transition hover:text-teal-400">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals are placed outside the footer but contained within the same fragment */}
      
      {/* Modal Content Helper Component (for organization and reuse) */}
      <ModalContentHelper modalOpen={modalOpen} closeModal={closeModal} />
    </>
  );
}

// Helper Component to hold all Modal content and logic, keeping the main Footer cleaner
const ModalContentHelper = ({ modalOpen, closeModal }) => {
    // Shared styling for content within all modals
    const contentClass = "text-gray-700 space-y-4";
    const headingClass = "text-teal-500 font-bold mt-4 mb-2 text-lg font-['Fredoka_One']";

    // Reusable content blocks
    const AboutContent = (
        <div className={contentClass}>
            <p>Kiddovents is a vibrant platform dedicated to creating magical experiences for children and families. We believe every child deserves to explore, learn, and have fun in a safe and engaging environment.</p>
            <p>Our mission is to connect families with amazing events, provide quality products, and create a community where memories are shared and celebrated.</p>
            <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div className="bg-gray-100 p-4 rounded-xl">
                    <span className="block text-3xl font-['Fredoka_One'] text-teal-500 mb-1">1000+</span>
                    <span className="text-sm text-gray-500">Happy Kids</span>
                </div>
                <div className="bg-gray-100 p-4 rounded-xl">
                    <span className="block text-3xl font-['Fredoka_One'] text-teal-500 mb-1">500+</span>
                    <span className="text-sm text-gray-500">Events Hosted</span>
                </div>
                <div className="bg-gray-100 p-4 rounded-xl">
                    <span className="block text-3xl font-['Fredoka_One'] text-teal-500 mb-1">50+</span>
                    <span className="text-sm text-gray-500">Partners</span>
                </div>
            </div>
        </div>
    );

    const PolicyContent = (
        <div className={contentClass}>
            <p>At Kiddovents, we take your privacy seriously. We collect only the information necessary to provide our services and ensure a safe experience for all users.</p>
            <h4 className={headingClass}>Information We Collect:</h4>
            <ul className="list-disc ml-6 space-y-1 text-sm">
              <li>Basic contact information for event bookings</li>
              <li>Event preferences and interests</li>
              <li>Purchase history for store items</li>
              <li>Game scores and achievements</li>
            </ul>
            <p>We never share your personal information with third parties without your explicit consent.</p>
        </div>
    );
    
    const TermsContent = (
        <div className={contentClass}>
            <p>By using Kiddovents, you agree to these terms of service:</p>
            <h4 className={headingClass}>User Responsibilities:</h4>
            <ul className="list-disc ml-6 space-y-1 text-sm">
              <li>Provide accurate information for bookings</li>
              <li>Respect other users and community guidelines</li>
              <li>Use the platform for its intended purpose</li>
              <li>Follow safety guidelines at events</li>
            </ul>
            <p>We reserve the right to modify these terms at any time. Continued use constitutes acceptance of changes.</p>
        </div>
    );
    
    const FAQContent = (
        <div className={contentClass}>
            <div className="space-y-6">
                <div className="border-b pb-4 border-gray-200">
                    <h4 className={headingClass}>How do I book an event?</h4>
                    <p className="text-sm">Simply click the "Book Now" button on any event card and fill out the booking form with your details.</p>
                </div>
                <div className="border-b pb-4 border-gray-200">
                    <h4 className={headingClass}>Can I cancel a booking?</h4>
                    <p className="text-sm">Yes, you can cancel bookings up to 24 hours before the event. Contact us for assistance.</p>
                </div>
                <div className="border-b pb-4 border-gray-200">
                    <h4 className={headingClass}>How do I earn points?</h4>
                    <p className="text-sm">Earn points by booking events, making purchases, playing games, and participating in community activities.</p>
                </div>
                <div>
                    <h4 className={headingClass}>Are the products safe for children?</h4>
                    <p className="text-sm">All products in our store are carefully selected and meet safety standards for children of appropriate ages.</p>
                </div>
            </div>
        </div>
    );

    const CookiesContent = (
        <div className={contentClass}>
            <p>We use cookies to enhance your experience on Kiddovents:</p>
            <h4 className={headingClass}>Types of Cookies:</h4>
            <ul className="list-disc ml-6 space-y-1 text-sm">
              <li><strong className="text-gray-800">Essential:</strong> Required for basic functionality</li>
              <li><strong className="text-gray-800">Performance:</strong> Help us improve the platform</li>
              <li><strong className="text-gray-800">Functional:</strong> Remember your preferences</li>
              <li><strong className="text-gray-800">Analytics:</strong> Understand how you use our site</li>
            </ul>
            <p className="text-sm pt-2">You can control cookie settings in your browser preferences.</p>
        </div>
    );


    const modals = {
        about: { title: "About Kiddovents", content: AboutContent },
        privacy: { title: "Privacy Policy", content: PolicyContent },
        terms: { title: "Terms of Service", content: TermsContent },
        faq: { title: "Frequently Asked Questions", content: FAQContent },
        cookies: { title: "Cookie Policy", content: CookiesContent },
    };

    const currentModal = modals[modalOpen];

    if (!currentModal) return null;

    return (
        <Modal title={currentModal.title} onClose={closeModal}>
            {currentModal.content}
        </Modal>
    );
};