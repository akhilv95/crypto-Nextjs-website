
"use client";
import Head from 'next/head'
import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    {
      question: "What is your favorite template from BRIX Templates?",
      answer: "Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices. Cursus sit amet dictum sit amet justo donec enim diam porttitor lacus luctus accumsan tortor posuere."
    },
    {
      question: "What is your favorite template from BRIX Templates?",
      answer: "Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices."
    },
    {
      question: "What is your favorite template from BRIX Templates?",
      answer: "Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices."
    },
    {
      question: "What is your favorite template from BRIX Templates?",
      answer: "Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices."
    }
  ]

  const testimonials = [
    {
      name: "Lorem ipsum dolor",
      role: "Lorem ipsum dolor",
      image: "/bitcoin.jpg",
      text: "Lorem ipsum dolor sit amet consectetur.",
      description: "Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim sagittis malesuada consectetur. Suspendisse lectus mi nulla consectetur elementum."
    },
   
  ]

  return (
    <>
      <Head>
        <title>BitNow - Cryptocurrency Platform</title>
        <meta name="description" content="Most trusted cryptocurrency platform" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Monomaniac+One&family=Poppins:wght@400;500;600&family=Raleway:wght@400;500;600&family=Open+Sans:wght@400;500;600;700&family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-[#091D22] via-[#091C23] to-[#091D22]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[1000px] h-[1000px] -left-[199px] top-[1095px] opacity-30">
            <div className="w-full h-full bg-gradient-to-r from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
          </div>
          <div className="absolute w-[1000px] h-[1000px] -left-[211px] top-[3608px] opacity-30">
            <div className="w-full h-full bg-gradient-to-r from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
          </div>
          <div className="absolute w-[1000px] h-[1000px] left-[640px] top-[2652px] opacity-30">
            <div className="w-full h-full bg-gradient-to-r from-blue-500/20 to-transparent rounded-full blur-3xl"></div>
          </div>
        </div>

        <header className="relative z-10">
          <div className="flex justify-between items-center px-6 sm:px-12 md:px-20 lg:px-32 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 relative">
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <circle cx="20" cy="20" r="18" fill="#5F82FF" stroke="#5F82FF" strokeWidth="2" />
                  <text x="20" y="26" textAnchor="middle" className="fill-white text-lg font-bold">₿</text>
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-[32px] text-[#D7F5FF] font-mono" style={{ fontFamily: 'Monomaniac One' }}>
                BitNow
              </h1>
            </div>

           
            <nav className="hidden md:flex items-center gap-6 lg:gap-12"  >
              <div className="flex gap-12 text-[#D7F5FF]">
                <a href="#" className="text-[#5F82FF] font-semibold">Home</a>
                <a href="#" className="hover:text-[#5F82FF]">About Us</a>
                <a href="#" className="hover:text-[#5F82FF]">Services</a>
                <a href="#" className="hover:text-[#5F82FF]">Page</a>
                <a href="#" className="hover:text-[#5F82FF]">News</a>
                <a href="#" className="hover:text-[#5F82FF]">Contact Us</a>
              </div>
              <button className="bg-[#5F82FF] text-[#F5FCFF] px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                Get Started
              </button>
            </nav>
          </div>
        </header>
 <section className="px-32 py-20 bg-[url('/bg.jpg')] bg-cover bg-center">
  <div className="absolute inset-y-0 left-0 w-1/2 -z-10">
      <Image
        src="/bitcoin1.jpg" 
        alt="Background"
        fill
        priority
        className="px-32 py-20 bg-[url('/bg.jpg')] bg-cover bg-center"
      /></div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#091D22] via-transparent to-[#091D22] opacity-80 -z-10"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="mb-12">
          <h2
            className="text-[64px] leading-[96px] font-mono text-[#E9EDF8] mb-8"
            style={{ fontFamily: "Monomaniac One" }}
          >
            Ultrices ut etiam vulputate ante congue jokichn na
          </h2>
          <div
            className="text-[63.86px] leading-[90px] font-mono text-[#5F82FF] capitalize"
            style={{ fontFamily: "Monomaniac One" }}
          >
            Lorem Ipsum Lorem Ipsum Lorem Ipsum
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-8 mb-16">
          <button className="bg-[#5F82FF] text-[#F5FCFF] px-5 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
            Learn More
          </button>
          <button className="text-[#E9EDF8] font-semibold hover:text-[#5F82FF] transition-colors">
            Watch Video
          </button>
        </div>

        <div className="relative">

  <div className="absolute left-[508px] top-[148px] flex flex-col items-start gap-1 animate-float">
    <div className="w-6 h-6 cursor-pointer">
      <div className="w-4 h-5 bg-black border-2 border-white filter drop-shadow-lg"></div>
    </div>
    <div className="bg-[#5F82FF] text-white text-xs px-3 py-2 rounded-tr-2xl rounded-bl-2xl rounded-br-3xl shadow-lg">
      Comprehensive Support
    </div>
  </div>

  
  <div className="absolute right-[508px] top-[16px] flex flex-col items-end gap-1 animate-float">
    <div className="bg-[#5F82FF] text-white text-xs px-3 py-2 rounded-tl-2xl rounded-br-2xl rounded-bl-3xl shadow-lg">
      Sustainable Growth
    </div>
    <div className="w-6 h-6 cursor-pointer transform rotate-180">
      <div className="w-4 h-5 bg-black border-2 border-white filter drop-shadow-lg"></div>
    </div>
  </div>
</div>

      </div>
    </section><br />
    <br /><br /><br /><br />

        {/* Services Section */}
        <section className="px-32 py-20 bg-gradient-to-b from-[#091C23]/30 via-[#084052]/20 to-[#091C23]/30">
          <div className="text-center mb-15">
            <h3 className="text-[40px] leading-[58px] font-mono text-[#E9EDF8] mb-7" style={{ fontFamily: 'Monomaniac One' }}>
              Most Trusted Cryptocurrency Platform
            </h3>
            <p className="text-xl text-[#E9EDF8] max-w-[572px] mx-auto leading-relaxed">
              Nec faucibus ut mauris iaculis tristique dolor aliquam. Euismod arcu arcu aliquet laoreet blandit. Nam velit euismod egestas in. Sed purus.
            </p>
          </div>

          {/* Service Cards */}
          <div className="flex gap-12 justify-center mb-20">
  {[1, 2, 3].map((item) => (
    <div
      key={item}
      className="w-[373px] h-[494px] rounded-3xl overflow-hidden group cursor-pointer relative"
    >
      {/* Image */}
      <Image
        src={`/service${item}.jpg`} 
        alt={`Service ${item}`}
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h4
          className="text-[32px] leading-[38px] font-bold text-white mb-2"
          style={{ fontFamily: "Montserrat" }}
        >
          Lorem Ipsum
        </h4>
        <p className="text-sm text-white leading-relaxed">
          Est quisque interdum gravida dui. Egestas morbi maecenas eu massa.
        </p>
      </div>
    </div>
  ))}
</div>
        </section>

{/* Testimonials Section */}
<section className="px-6 md:px-32 py-20">
  <div className="overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide">
    <div className="flex gap-9 flex-nowrap">
      {[...Array(10)].map((_, index) => (
        <div
          key={index}
          className="flex-shrink-0 w-[331px] h-[431px] bg-[#1F5464]/30 rounded-3xl p-6 flex flex-col gap-6 shadow-lg snap-center"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src={`/testimonials/user${index + 1}.jpg`}
                alt={`User ${index + 1}`}
                width={96}
                height={96}
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <h5 className="text-white text-base mb-2">
                Lorem ipsum dolor {index + 1}
              </h5>
              <p className="text-gray-300 text-sm">Lorem ipsum dolor</p>
            </div>
          </div>

          {/* Testimonial Text */}
          <div className="flex-1 relative">
            <div className="absolute -left-20 bottom-26 w-25 h-20 bg-orange-400/20 rounded-full transform rotate-12"></div>
            <h6 className="text-white text-base leading-6 mb-2">
              Lorem ipsum dolor sit amet consectetur.
            </h6>
            <p className="text-gray-300 text-sm leading-6">
              Lorem ipsum dolor sit amet consectetur. Ipsum eu aenean dignissim
              sagittis malesuada consectetur. Suspendisse lectus mi nulla
              consectetur elementum.
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
        {/* FAQ Section */}
        <section className="px-32 py-20">
          <div className="max-w-5xl mx-auto bg-gray-200/18 rounded-[40px] p-10">
            <div className="text-center mb-10">
              <h3 className="text-[40px] leading-[58px] font-mono text-white mb-7" style={{ fontFamily: 'Monomaniac One' }}>
                Most Trusted Cryptocurrency Platform
              </h3>
              <p className="text-xl text-white max-w-[572px] mx-auto leading-relaxed">
                Nec faucibus ut mauris iaculis tristique dolor aliquam. Euismod arcu arcu aliquet laoreet blandit. Nam velit euismod egestas in. Sed purus.
              </p>
            </div>

            <div className="bg-[#5E767F] rounded-3xl p-6">
              <div className="space-y-10">
                {faqs.map((faq, index) => (
                  <div key={index}>
                    <div
                      className="flex items-center gap-6 cursor-pointer py-2"
                      onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    >
                      <div className="w-6 h-6 flex items-center justify-center">
                        {openFaq === index ? (
                          <div className="w-3 h-0.5 bg-black"></div>
                        ) : (
                          <div className="relative">
                            <div className="w-3 h-0.5 bg-black"></div>
                            <div className="w-0.5 h-3 bg-black absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                          </div>
                        )}
                      </div>
                      <h4 className="text-[22px] leading-7 font-medium text-black flex-1">
                        {faq.question}
                      </h4>
                    </div>
                    
                    {openFaq === index && (
                      <div className="ml-12 mt-3">
                        <p className="text-lg leading-[30px] text-[#252525]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                    
                    {index < faqs.length - 1 && (
                      <div className="w-full h-px bg-[#091C23] mt-8"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative">
          <div className="bg-gradient-to-t from-[#1F5464] to-transparent pt-10 pb-0">
            <div className="px-32">
              <div className="flex justify-between items-start mb-16">
                <div className="flex flex-col justify-between h-[250px]">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="w-10 h-10 relative">
                        <svg viewBox="0 0 40 40" className="w-full h-full">
                          <circle cx="20" cy="20" r="18" fill="#5F82FF" stroke="#5F82FF" strokeWidth="2" />
                          <text x="20" y="26" textAnchor="middle" className="fill-white text-lg font-bold">₿</text>
                        </svg>
                      </div>
                      <h2 className="text-[32px] font-mono text-[#D7F5FF]" style={{ fontFamily: 'Monomaniac One' }}>
                        BitNow
                      </h2>
                    </div>
                    <p className="text-sm text-white leading-relaxed max-w-[194px]">
                      Lorem Ipsum, jhdjnfnj Htehiuijnerv
                    </p>
                  </div>
                  
                  <div className="flex gap-8">
                    <div className="w-10 h-10 bg-[#091C23] rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 fill-[#5F82FF]" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </div>
                    <div className="w-10 h-10 bg-[#091C23] rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 fill-[#5F82FF]" viewBox="0 0 24 24">
                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                      </svg>
                    </div>
                    <div className="w-10 h-10 bg-[#091C23] rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 fill-[#5F82FF]" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.1.12.112.225.085.402-.09.402-.293 1.177-.334 1.345-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.001 12.017.001z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="flex gap-26">
                  
                  <div className="space-y-8">
                    <h4 className="text-xl font-semibold text-[#D7F5FF]">Other Pages</h4>
                    <div className="space-y-5">
                      {['Home', 'About Us', 'Services', 'Token Sale', 'Contact'].map((link) => (
                        <div key={link} className="flex items-center gap-2">
                          <svg className="w-6 h-6 text-[#5F82FF] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <a href="#" className="text-[#D7F5FF] hover:text-[#5F82FF]">{link}</a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div className="space-y-8">
                    <h4 className="text-xl font-semibold text-[#D7F5FF]">Quick Links</h4>
                    <div className="space-y-5">
                      {['Privacy Policy', 'Term Of Service', 'Disclaimer', 'Credits', 'FAQ'].map((link) => (
                        <div key={link} className="flex items-center gap-2">
                          <svg className="w-6 h-6 text-[#5F82FF] rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          <a href="#" className="text-[#D7F5FF] hover:text-[#5F82FF]">{link}</a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="space-y-6">
                    <h4 className="text-xl font-semibold text-[#D7F5FF]">Newsletter</h4>
                    <p className="text-[#E6FCFF] leading-relaxed max-w-[339px]">
                      At habitant maecenas lacus adipiscing non. Accumsan etiam non praesent
                    </p>
                    <div className="space-y-4">
                      <input
                        type="email"
                        placeholder="Your email adress"
                        className="w-full px-3 py-2 bg-white rounded-lg text-sm text-[#091C23]/36 placeholder-[#091C23]/36"
                      />
                      <button className="w-full bg-[#5F82FF] text-[#002B45] py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="border-t border-[#D7F5FF]/4 pt-4 pb-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-10">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 fill-[#D7F5FF]" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <span className="text-[#D7F5FF]">Cestina</span>
                      <svg className="w-6 h-6 text-[#D7F5FF] -rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="flex gap-8 text-sm text-[#D7F5FF]">
                    <a href="#" className="hover:text-[#5F82FF]">Privacy Policy</a>
                    <a href="#" className="hover:text-[#5F82FF]">Notice at Collection</a>
                    <a href="#" className="hover:text-[#5F82FF]">Terms</a>
                    <span>Copyright © 2023 Atlassian</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}