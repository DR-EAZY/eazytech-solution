import { motion } from 'framer-motion'
import {
  Globe,
  FileCode,
  Server,
  Database,
  Network,
  Shield,
} from 'lucide-react'

const skills = [
  {
    icon: Globe,
    name: 'HTML & CSS',
    category: 'Frontend',
  },
  {
    icon: FileCode,
    name: 'JavaScript',
    category: 'Frontend',
  },
  {
    icon: FileCode,
    name: 'React.js',
    category: 'Frontend',
  },
  {
    icon: Server,
    name: 'Express.js',
    category: 'Backend',
  },
  {
    icon: Server,
    name: 'Python & Flask',
    category: 'Backend',
  },
  {
    icon: Database,
    name: 'MySQL',
    category: 'Database',
  },
  {
    icon: Network,
    name: 'Computer Networking',
    category: 'Infrastructure',
  },
  {
    icon: Shield,
    name: 'IT Support',
    category: 'Technical Support',
  },
]

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold mb-3">My Skills</p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technologies I Work With
          </h2>

          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            I use modern tools and technologies to build robust web
            applications and deliver reliable technology solutions.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-1 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center mb-4">
                  <Icon className="text-blue-400" size={24} />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {skill.name}
                </h3>

                <p className="text-slate-400 text-sm">
                  {skill.category}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills