"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/Main/10_Footer"; // Adjust path if needed

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f6f6f6] flex flex-col">
      
      {/* =========================================
          1. HEADER SECTION (Grid Background)
      ========================================= */}
      <section className="relative pt-32 pb-24 px-4 md:px-8 text-center overflow-hidden">
        
        {/* Subtle dot/grid pattern */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Pill Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-md mb-6">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Legal</span>
            <div className="w-2 h-2 bg-black rounded-[2px]" />
          </motion.div>
          
          {/* Heading */}
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-7xl font-medium text-[#21201b] leading-[1.1] tracking-tight mb-6">
            Privacy Policy
          </motion.h1>
        </motion.div>
      </section>

      {/* =========================================
          2. CONTENT SECTION (Rich Text)
      ========================================= */}
      <section className="relative z-10 max-w-[800px] mx-auto px-4 md:px-8 pb-32 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="prose prose-lg max-w-none text-[#504d49] leading-relaxed"
        >
          
          {/* Section 1 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">1. Information we collect</h2>
            
            <h3 className="text-xl font-medium text-[#21201b] mt-8 mb-4">1.1 Personal information</h3>
            <p className="mb-4">We may collect the following when you submit a form or contact an agent:</p>
            <ul className="list-disc pl-6 space-y-2 mb-8 marker:text-black/30">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Property preferences</li>
              <li>Property submission details</li>
              <li>Location information voluntarily provided</li>
            </ul>

            <h3 className="text-xl font-medium text-[#21201b] mt-8 mb-4">1.2 Usage data</h3>
            <p className="mb-4">Automatically collected when you browse the website:</p>
            <ul className="list-disc pl-6 space-y-2 mb-8 marker:text-black/30">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited</li>
              <li>Time spent on the site</li>
              <li>Referring websites</li>
            </ul>

            <h3 className="text-xl font-medium text-[#21201b] mt-8 mb-4">1.3 Cookies & tracking</h3>
            <p className="mb-8">We use cookies to improve website performance, save your preferences, and analyze traffic patterns. You can disable cookies anytime in your browser settings.</p>
          </motion.div>

          {/* Section 2 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">2. How we use your information</h2>
            <p className="mb-4">We use your data to:</p>
            <ol className="list-decimal pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Respond to inquiries and connect you with agents</li>
              <li>Provide home valuations or property-related services</li>
              <li>Create and improve listings and neighborhood insights</li>
              <li>Personalize your browsing experience</li>
              <li>Improve website performance and user experience</li>
              <li>Send updates or newsletters (only if you subscribe)</li>
              <li>Prevent fraud or misuse of our platform</li>
            </ol>
            <p className="mb-8">We do <strong className="text-[#21201b] font-medium">not</strong> sell or rent your information to third parties.</p>
          </motion.div>

          {/* Section 3 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">3. How we share your information</h2>
            <p className="mb-4">We may share your data only with:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li><strong className="text-[#21201b] font-medium">Licensed Realist agents</strong> who assist with your property inquiry</li>
              <li><strong className="text-[#21201b] font-medium">Trusted service providers</strong> (hosting, analytics, email systems)</li>
              <li><strong className="text-[#21201b] font-medium">Legal authorities</strong> only when required by law</li>
            </ul>
            <p className="mb-8">Your information is never shared for advertising or unrelated marketing purposes.</p>
          </motion.div>

          {/* Section 4 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">4. Data protection & security</h2>
            <p className="mb-4">We take reasonable technical and organizational measures to protect your information, including:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Encrypted data transmission (SSL)</li>
              <li>Secure server storage</li>
              <li>Limited staff access</li>
              <li>Routine security checks</li>
            </ul>
            <p className="mb-8">While no online platform is 100% risk-free, we work continuously to maintain a secure environment.</p>
          </motion.div>

          {/* Section 5 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">5. Your rights</h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Access the personal data we hold</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your data (“Right to be forgotten”)</li>
              <li>Opt out of marketing communications</li>
              <li>Disable cookies anytime</li>
            </ul>
            <p className="mb-8">
              To make a request, contact us at <a href="mailto:privacy@realist.com" className="text-[#21201b] font-medium hover:text-black/60 transition-colors underline underline-offset-4">privacy@realist.com</a>.
            </p>
          </motion.div>

          {/* Section 6 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">6. Third-party links</h2>
            <p className="mb-4">Our website may include links to external pages.<br/>We are not responsible for:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Their content</li>
              <li>Their privacy practices</li>
              <li>Their data handling policies</li>
            </ul>
            <p className="mb-8">Please review their policies before interacting with them.</p>
          </motion.div>

          {/* Section 7 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">7. Property submissions and listings</h2>
            <p className="mb-4">If you submit a property:</p>
            <ul className="list-disc pl-6 space-y-2 mb-8 marker:text-black/30">
              <li>You agree that Realist may publish listing photos, descriptions, and location details</li>
              <li>You confirm that all submitted content belongs to you or you have permission to use it</li>
              <li>We may edit or remove listings that violate our standards</li>
            </ul>
          </motion.div>

          {/* Section 8 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">8. Children’s privacy</h2>
            <p className="mb-8">
              Realist does not knowingly collect personal information from anyone under <strong className="text-[#21201b] font-medium">18 years old</strong>.<br/>
              If you believe a minor has submitted data, contact us immediately.
            </p>
          </motion.div>

          {/* Section 9 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">9. Updates to this policy</h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time.<br/>
              When changes are made, the “Last Updated” date will be revised at the top of the page.
            </p>
            <p className="mb-8">Continued use of our website means you accept any updated terms.</p>
          </motion.div>

          {/* Section 10 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">10. Contact us</h2>
            <p className="mb-6">If you have any questions about this Privacy Policy or how your data is used, reach out anytime:</p>
            <p className="mb-2">📧 <a href="mailto:privacy@realist.com" className="text-[#21201b] font-medium hover:text-black/60 transition-colors underline underline-offset-4">privacy@realist.com</a></p>
            <p className="mb-2">📞 <strong className="text-[#21201b] font-medium">(000) 000-0000</strong></p>
            <p>Or through our <Link href="/contact" className="text-[#21201b] font-medium hover:text-black/60 transition-colors underline underline-offset-4">Contact Us</Link> page.</p>
          </motion.div>

        </motion.div>
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}