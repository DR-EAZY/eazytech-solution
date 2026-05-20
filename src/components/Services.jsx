import { motion } from 'framer-motion'
import { Code2, Globe, Network, Wrench, Laptop } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Modern responsive websites and web apps using React and JavaScript.',
  },
  {
    icon: Globe,
    title: 'Business Websites',
    desc: 'Professional websites for businesses, brands, and companies.',
  },
  {
    icon: Network,
    title: 'Networking Solutions',
    desc: 'Network setup, configuration, and maintenance for organizations.',
  },
  {
    icon: Wrench,
    title: 'IT Support',
    desc: 'System troubleshooting, repairs, and technical support.',
  },
  {
    icon: Laptop,
    title: 'Tech Consulting',
    desc: 'Helping businesses choose and implement the right technology.',
  },
]

function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold">Services</p>
          <h2 className="text-4xl font-bold">What I Offer</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon

            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-blue-500 transition"
              >
                <Icon className="text-blue-400 mb-4" size={30} />
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm">{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services