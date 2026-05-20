function Footer() {
  return (
    <footer className="py-10 bg-slate-950 border-t border-slate-800 text-center">
      <h3 className="text-xl font-bold text-blue-400">
        EazyTech Solution
      </h3>

      <p className="text-slate-500 mt-2">
        © {new Date().getFullYear()} All rights reserved
      </p>
    </footer>
  )
}

export default Footer