import React from "react";
import {
  FaShieldAlt,
  FaShippingFast,
  FaHeadset,
  FaCheckCircle,
  FaArrowRight,
  FaHeart,
  FaRocket,
  FaStar,
} from "react-icons/fa";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
} from "framer-motion";
import { ShineBorder } from "@/components/ui/shine-border";
import { NumberTicker } from "@/components/ui/number-ticker";
import { RainbowButton } from "@/components/ui/rainbow-button";
const About = () => {


const { scrollYProgress } = useScroll();
 
const x = useTransform(scrollYProgress,
  [0, 0.3],
  [0,300]
)


  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-white">
        
        {/* Background decoration */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-60" />
        <div className="absolute top-72 -left-40 h-80 w-80 rounded-full bg-indigo-100 blur-3xl opacity-50" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pt-28">

          {/* Small label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-600"></span>

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              About PixelStore
            </span>
          </div>

          {/* Main heading */}
          <div className="max-w-5xl">
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-8xl">
              Technology that fits
              <span className="block text-blue-600">
                your everyday life.
              </span>
            </h1>
          </div>


          <motion.div  
          initial={{ opacity:0 , x:-50}}
          animate={{ opacity:1 , x:0}}
          transition={{ duration:0.4}}
          style={{ 
           x
          }}>
            <p className='h-2 w-50 bg-black relative left-4 bottom-25'></p>
          </motion.div>

          {/* Description */}
          <div className="mt-10 flex max-w-4xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-2xl text-lg leading-8 text-slate-500 sm:text-xl">
              PixelStore makes technology shopping simple, reliable, and
              enjoyable. We bring carefully selected products together with
              transparent service and a customer-first experience.
            </p>

            <button
              onClick={() => window.location.href = "/products"}
              className="group flex w-fit items-center gap-3 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-200"
            >
              Explore Products

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Hero line */}
          <div className="mt-20 h-px w-full bg-slate-200"></div>

          {/* Stats */}
          <div className="grid grid-cols-2 divide-x divide-slate-200 md:grid-cols-4">
            
            <div className="py-8 pr-6">
              <h3 className="text-3xl font-bold text-slate-950">
                 <NumberTicker   value={10}/>K+
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Happy Customers
              </p>
            </div>


            

            <div className="px-6 py-8">
              <h3 className="text-3xl font-bold text-slate-950">
               <NumberTicker   value={500}/>+
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Products
              </p>
            </div>

            <div className="px-6 py-8">
              <h3 className="text-3xl font-bold text-slate-950">
                 <NumberTicker   value={99.9}/>%
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Customer Satisfaction
              </p>
            </div>

            <div className="py-8 pl-6">
              <h3 className="text-3xl font-bold  text-slate-950">
                 <NumberTicker   value={24}/>/7
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Customer Support
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* ================= STORY ================= */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Visual */}
            <div className="relative">
              
              <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] bg-slate-950 p-8 sm:p-12">

                {/* Decorative circles */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"></div>
                <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10"></div>

                <div className="relative flex h-full min-h-[400px] flex-col justify-between">

                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30">
                      <FaRocket size={22} />
                    </div>

                    <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                      Our Beginning
                    </p>
                  </div>

                  <div>
                    <h3 className="max-w-md text-4xl font-bold leading-tight text-white sm:text-5xl">
                      Built around a simple idea.
                    </h3>

                    <p className="mt-6 max-w-md leading-7 text-slate-400">
                      Great technology should be easy to discover, easy to
                      purchase, and backed by people you can trust.
                    </p>
                  </div>

                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-8 -right-5 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <FaHeart />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Customer First
                    </p>
                    <p className="text-xs text-slate-500">
                      Always our priority
                    </p>
                  </div>
                </div>
              </div>

            </div>


            {/* Text */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Our Story
              </p>

              <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                More than just a place to shop.
              </h2>

              <div className="mt-8 space-y-5 text-lg leading-8 text-slate-500">
                <p>
                  PixelStore was created with one goal in mind: to make online
                  shopping for technology feel effortless.
                </p>

                <p>
                  Instead of overwhelming customers with endless choices, we
                  focus on bringing quality products, clear information, and a
                  smooth shopping experience together in one place.
                </p>

                <p>
                  From the moment you discover a product to the moment it
                  arrives at your door, we believe every part of the experience
                  should feel simple and dependable.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <FaCheckCircle className="text-blue-600" />

                <span className="font-semibold text-slate-800">
                  Quality products. Honest service. Better shopping.
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ================= MISSION ================= */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Our Mission
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Making better shopping experiences possible.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              We believe technology shopping shouldn't be complicated.
              PixelStore combines quality products, trustworthy service, and
              thoughtful design to create an experience customers can rely on.
            </p>

          </div>


          {/* Values */}
          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {/* Card */}

  <div className="relative group rounded-3xl overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-2 ">
  <ShineBorder
    shineColor={[
      "#00FFFF",
      "#0066FF",
      "#7C00FF",
      "#FF00FF",
      "#FF0055",
      "#FF6600",
      "#FFE600"
    ]}
    duration={6}
  />

  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
    <FaShieldAlt size={21} />
  </div>

  <h3 className="mt-7 text-xl font-bold text-slate-950">
    Trusted Quality
  </h3>

  <p className="mt-3 leading-7 text-slate-500">
    We focus on products that meet our standards for quality and reliability.
  </p>
</div>

<div className="relative group rounded-3xl overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-2 ">
  <ShineBorder
    shineColor={[
      "#00FFFF",
      "#0066FF",
      "#7C00FF",
      "#FF00FF",
      "#FF0055",
      "#FF6600",
      "#FFE600"
    ]}
    duration={6}
  />

  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
    <FaShippingFast size={21} />
  </div>

  <h3 className="mt-7 text-xl font-bold text-slate-950">
    Fast Delivery
  </h3>

  <p className="mt-3 leading-7 text-slate-500">
    We work to make sure your purchases reach you quickly and safely.
  </p>
</div>

<div className="relative group rounded-3xl overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-2 ">
  <ShineBorder
    shineColor={[
      "#00FFFF",
      "#0066FF",
      "#7C00FF",
      "#FF00FF",
      "#FF0055",
      "#FF6600",
      "#FFE600"
    ]}
    duration={6}
  />

  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
    <FaHeadset size={21} />
  </div>

  <h3 className="mt-7 text-xl font-bold text-slate-950">
    Real Support
  </h3>

  <p className="mt-3 leading-7 text-slate-500">
    Questions or concerns? Our customer-focused support is here to help.
  </p>
</div>

<div className="relative group rounded-3xl overflow-hidden bg-white p-8 transition-all duration-300 hover:-translate-y-2 ">
  <ShineBorder
    shineColor={[
      "#00FFFF",
      "#0066FF",
      "#7C00FF",
      "#FF00FF",
      "#FF0055",
      "#FF6600",
      "#FFE600"
    ]}
    duration={6}
  />

  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
    <FaStar size={21} />
  </div>

  <h3 className="mt-7 text-xl font-bold text-slate-950">
    Customer First
  </h3>

  <p className="mt-3 leading-7 text-slate-500">
    Every decision starts with one question: does this make the customer experience better?
  </p>
</div>

</div>
</div>
</section>



      {/* ================= CTA ================= */}
      <section className="px-6 pb-20 lg:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-blue-600 px-8 py-16 text-center sm:px-12 lg:py-20">

          {/* Decorative elements */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10"></div>
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-white/10"></div>

          <div className="relative">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
              Ready to explore?
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find something you'll love.
            </h2>



            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
              Discover products selected to make your everyday life better,
              smarter, and more convenient.
            </p>

            <button
              onClick={() => window.location.href = "/products"}
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-blue-600 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Shop Now

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;