export default function Intro() {
  return (
    <section id="intro" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Kim jesteśmy?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Jesteśmy zespołem doświadczonych deweloperów i projektantów, którzy specjalizują się w tworzeniu nowoczesnych, responsywnych stron internetowych. Nasza misja to pomaganie firmom w osiąganiu sukcesu poprzez wysokiej jakości rozwiązania technologiczne.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-300">Doświadczenie w branży IT</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-300">Nowoczesne technologie</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-gray-300">Indywidualne podejście</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl p-8 text-center">
            <div className="text-6xl font-bold text-white mb-4">50+</div>
            <div className="text-xl text-white/90 mb-6">Zrealizowanych projektów</div>
            <div className="text-4xl font-bold text-white mb-4">100%</div>
            <div className="text-xl text-white/90">Zadowolonych klientów</div>
          </div>
        </div>
      </div>
    </section>
  )
}
