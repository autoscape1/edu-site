/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { AboutQuote } from './components/sections/AboutQuote';
import { AboutBio } from './components/sections/AboutBio';
import { AboutWho } from './components/sections/AboutWho';
import { Transformations } from './components/sections/Transformations';
import { Testimonials } from './components/sections/Testimonials';
import { Pricing } from './components/sections/Pricing';
import { CTABanner } from './components/sections/CTABanner';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

export default function App() {
  return (
    <>
      <div className="bg-noise" />
      <Navbar />
      <main>
        <Hero />
        <section id="sobre" className="relative w-full py-24 md:py-32 px-4 sm:px-8 lg:px-12 bg-brand-bg">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-10 lg:col-start-2">
                    <AboutWho />
                </div>
                <div className="lg:col-span-10 lg:col-start-2">
                    <AboutQuote />
                </div>
                <div className="lg:col-span-10 lg:col-start-2">
                    <Transformations />
                </div>
                <div className="lg:col-span-10 lg:col-start-2">
                    <AboutBio />
                </div>
            </div>
        </section>
        <Testimonials />
        <Pricing />
        <CTABanner />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
