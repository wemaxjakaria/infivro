export default function Hero() {
  return (
    <section className="pt-16 min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Trust Element */}
          <div className="mb-8">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 border-2 border-gray-900 flex items-center justify-center text-white font-bold text-sm"
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-gray-300 text-sm">Zaufany partner</p>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Zakodujemy Twój sukces – kreatywnie i{' '}
            <span className="text-green-400 italic">na czas</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Projektujemy i budujemy strony www dla produktów. Działamy skutecznie w oparciu o dopasowane rozwiązania.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors min-w-[200px]">
              Zobacz, co robimy
            </button>
            <button className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-300 transition-colors min-w-[200px]">
              Porozmawiajmy
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
