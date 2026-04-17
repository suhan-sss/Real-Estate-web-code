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

export default function TermsAndConditionsPage() {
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
            Terms and Conditions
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
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">1. Acceptance of terms</h2>
            <p className="mb-4">By accessing Realist’s website, submitting property information, contacting our agents, or using any tools (such as home valuations or neighborhood guides), you confirm that:</p>
            <ol className="list-decimal pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>You are at least 18 years old.</li>
              <li>You agree to comply with these Terms and Conditions.</li>
              <li>You are using the website for lawful purposes only.</li>
            </ol>
            <p className="mb-8">If you do not meet these conditions, you may not use our services.</p>
          </motion.div>

          {/* Section 2 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">2. Services we provide</h2>
            <p className="mb-4">Realist offers property-related resources including:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Residential and commercial property listings</li>
              <li>Home valuation tools</li>
              <li>Neighborhood information</li>
              <li>Agent profiles and contact services</li>
              <li>Property submission features</li>
              <li>Guides, news, and blog content</li>
            </ul>
            <p className="mb-8">We may update, change, or discontinue parts of the platform at any time without prior notice.</p>
          </motion.div>

          {/* Section 3 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">3. User responsibilities</h2>
            <p className="mb-4">When using our website, you agree that:</p>
            <ol className="list-decimal pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>All information you submit is accurate and truthful.</li>
              <li>You will not upload false, misleading, or fraudulent property details.</li>
              <li>You will not attempt to hack, disrupt, or misuse the website.</li>
              <li>You will not impersonate an agent, homeowner, or another user.</li>
            </ol>
            <p className="mb-8">Any misuse may result in restricted access or removal of submitted content.</p>
          </motion.div>

          {/* Section 4 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">4. Property listings and accuracy</h2>
            <p className="mb-4">Realist strives to provide the most accurate and up-to-date information, but:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Property details may change without notice</li>
              <li>Prices, availability, and features are not guaranteed</li>
              <li>Images may be representative and not always exact</li>
            </ul>
            <p className="mb-8">We encourage users to verify information independently before making decisions.</p>
          </motion.div>

          {/* Section 5 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">5. Agent contact and communication</h2>
            <p className="mb-4">By contacting an agent through the website, you agree that:</p>
            <ol className="list-decimal pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Realist may forward your details to the appropriate agent.</li>
              <li>Agents may contact you via email or phone.</li>
              <li>You are requesting property-related assistance voluntarily.</li>
            </ol>
            <p className="mb-8">We do not guarantee specific response times or outcomes.</p>
          </motion.div>

          {/* Section 6 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">6. Intellectual property rights</h2>
            <p className="mb-4">All content on Realist’s website — including text, images, UI designs, branding, logos, blogs, and digital assets — is protected by copyright.</p>
            <p className="mb-4">You may not:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Copy or redistribute content</li>
              <li>Reproduce designs or assets</li>
              <li>Use our branding without permission</li>
            </ul>
            <p className="mb-8">You may use the website for personal browsing only.</p>
          </motion.div>

          {/* Section 7 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">7. Third-party links</h2>
            <p className="mb-4">Realist may link to outside resources or listing platforms. These external sites:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Are not controlled by Realist</li>
              <li>Have their own privacy and legal policies</li>
              <li>Are used at your own discretion</li>
            </ul>
            <p className="mb-8">We are not responsible for any issues arising from third-party websites.</p>
          </motion.div>

          {/* Section 8 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">8. Limitation of liability</h2>
            <p className="mb-4">Realist is not liable for:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Financial losses</li>
              <li>Missed opportunities</li>
              <li>Inaccuracies in property listings</li>
              <li>Technical issues or downtime</li>
              <li>Decisions you make based on website information</li>
            </ul>
            <p className="mb-8">All real estate decisions should be made with appropriate professional advice.</p>
          </motion.div>

          {/* Section 9 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">9. Privacy and data usage</h2>
            <p className="mb-4">
              Your data is handled according to our <Link href="/privacy" className="font-medium text-[#21201b] hover:text-black/60 transition-colors underline underline-offset-4">Privacy Policy</Link>.<br/>
              By using our site, you agree that we may:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>Collect basic usage data</li>
              <li>Store contact information you submit</li>
              <li>Use your information to improve services</li>
            </ul>
            <p className="mb-8">We do not sell user data to third parties.</p>
          </motion.div>

          {/* Section 10 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">10. Property submissions</h2>
            <p className="mb-4">If you submit a property through our website:</p>
            <ol className="list-decimal pl-6 space-y-2 mb-6 marker:text-black/30">
              <li>You confirm that you are the owner or authorized representative.</li>
              <li>All details must be truthful and accurate.</li>
              <li>We may edit or remove submissions that violate our guidelines.</li>
            </ol>
            <p className="mb-8">We reserve the right to reject incomplete or inappropriate submissions.</p>
          </motion.div>

          {/* Section 11 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">11. Changes to these terms</h2>
            <p className="mb-8">
              Realist may update these Terms and Conditions at any time.<br/>
              Revisions take effect immediately when published on this page.
            </p>
          </motion.div>

          {/* Section 12 */}
          <motion.div variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-medium text-[#21201b] mb-6">12. Contact information</h2>
            <p className="mb-6">If you have questions about these Terms and Conditions, you can reach us at:</p>
            <p className="mb-2">
              <a href="mailto:support@realist.com" className="text-[#21201b] font-medium hover:text-black/60 transition-colors underline underline-offset-4">
                <strong>support@realist.com</strong>
              </a>
            </p>
            <p>
              Or through our <Link href="/contact" className="text-[#21201b] font-medium hover:text-black/60 transition-colors underline underline-offset-4"><strong>Contact Us</strong></Link> page.
            </p>
          </motion.div>

        </motion.div>
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}