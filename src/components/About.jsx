// src/components/About.jsx

import { motion } from 'framer-motion'
import {
  Code2,
  Network,
  Wrench,
  Database,
} from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Building modern and responsive web applications.',
  },
  {
    icon: Network,
    title: 'Networking',
    description: 'Configuring and maintaining network infrastructure.',
  },
  {
    icon: Wrench,
    title: 'IT Support',
    description: 'Troubleshooting systems and business devices.',
  },
  {
    icon: Database,
    title: 'Backend Development',
    description:
      'Building scalable APIs and server-side applications with Express.js, Flask, and MySQL.',
  },
]

function About() {
  return (
    <section id="about" className="py-24 px-6 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold mb-3">About Me</p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Turning Ideas into Digital Solutions
          </h2>

          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            I am Adebisi Israel (DR EAZY), founder of EazyTech Solution.
            I specialize in web development, backend engineering,
            networking, and IT support. My goal is to help businesses and
            organizations solve real-world problems with technology.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Full-Stack Developer & Technology Specialist
            </h3>

            <p className="text-slate-400 leading-relaxed mb-6">
              I build modern websites and business applications using
              React, JavaScript, Express.js, Python, Flask, and MySQL.
              I focus on creating responsive, scalable, and user-friendly
              solutions tailored to business needs.
            </p>

            <p className="text-slate-400 leading-relaxed mb-8">
              In addition to software development, I provide networking
              and IT support services backed by years of practical
              experience managing systems, devices, and infrastructure.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-3xl font-bold text-blue-400">3+</h4>
                <p className="text-slate-400">Years IT Experience</p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-blue-400">12+</h4>
                <p className="text-slate-400">Technologies Used</p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-blue-400">5+</h4>
                <p className="text-slate-400">Projects Built</p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-blue-400">100%</h4>
                <p className="text-slate-400">Passion for Technology</p>
              </div>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center mb-4">
                    <Icon className="text-blue-400" size={24} />
                  </div>

                  <h4 className="text-xl font-semibold mb-2">
                    {item.title}
                  </h4>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About