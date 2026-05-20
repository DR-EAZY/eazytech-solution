import { ReactTyped } from 'react-typed'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 font-semibold mb-4">
            Technology Made Easy
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Hi, I'm <span className="text-blue-500">Adebisi Israel</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-slate-200">
            <ReactTyped
              strings={[
                'Web Development Services',
                'Networking Solutions',
                'IT Support Services',
                'Business Web Applications',
                'Technology Consulting',
              ]}
              typeSpeed={60}
              backSpeed={40}
              backDelay={2000}
              loop
            />
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl">
            Founder of EazyTech Solution. I build modern websites and web
            applications while providing networking and IT support solutions for
            businesses and organizations.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition"
            >
              View Projects
            </a>

            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-slate-600 hover:border-blue-500 rounded-xl font-semibold transition"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
            <div className="absolute inset-0 bg-blue-600 blur-3xl opacity-30 rounded-full"></div>
            <img
              src="/profile.jpg"
              alt="Adebisi Israel"
              className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero