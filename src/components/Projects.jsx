import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Hostel Allocation System',
    desc: 'Full-stack system for managing hostel rooms and students.',
    tech: 'React, Node.js, MySQL',
  },
  {
    title: 'Hotel Device Manager',
    desc: 'Tracks and manages hotel IT devices and maintenance.',
    tech: 'Flask, MySQL, JavaScript',
  },
  {
    title: 'Camera Management System',
    desc: 'System for monitoring and managing CCTV cameras.',
    tech: 'PHP, MySQL, JS',
  },
]

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold">Projects</p>
          <h2 className="text-4xl font-bold">My Work</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm mb-3">{p.desc}</p>
              <p className="text-blue-400 text-xs">{p.tech}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects