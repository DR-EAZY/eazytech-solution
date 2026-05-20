import { Mail, Phone, GitBranch } from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-blue-400 font-semibold">Contact</p>
        <h2 className="text-4xl font-bold mb-10">Get In Touch</h2>

        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3">
            <Mail />
            <p className="text-slate-300">youremail@gmail.com</p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Phone />
            <p className="text-slate-300">+234 XXX XXX XXXX</p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <GitBranch />
            <p className="text-slate-300">https://github.com/DR-EAZY</p>
          </div>
        </div>

        <p className="text-slate-400 mt-10">
          Let’s build something great together 🚀
        </p>
      </div>
    </section>
  )
}

export default Contact