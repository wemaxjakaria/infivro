export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "POP Party Party!",
      description: "Event website with modern design",
      image: "/api/placeholder/400/300",
      category: "Event",
      tags: ["Event", "Entertainment", "Korean"],
      bgColor: "bg-gray-800",
      textColor: "text-white"
    },
    {
      id: 2,
      title: "Brain Injury Support",
      description: "Healthcare platform for brain injury rehabilitation",
      image: "/api/placeholder/400/300",
      category: "Healthcare",
      tags: ["Healthcare", "Rehabilitation", "Support"],
      bgColor: "bg-white",
      textColor: "text-gray-900"
    },
    {
      id: 3,
      title: "Company Partnership",
      description: "Business support and analytics platform",
      image: "/api/placeholder/400/300",
      category: "Business",
      tags: ["Analytics", "Partnership", "Brand"],
      bgColor: "bg-blue-600",
      textColor: "text-white"
    }
  ]

  return (
    <section id="portfolio" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nasze projekty
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Zobacz przykłady naszych realizacji i przekonaj się o jakości naszych usług
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`${project.bgColor} rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300`}
            >
              <div className="h-64 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <div className="text-center p-6">
                  <h3 className={`text-2xl font-bold ${project.textColor} mb-4`}>
                    {project.title}
                  </h3>
                  <p className={`${project.textColor} opacity-80 mb-4`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          project.textColor === 'text-white' 
                            ? 'bg-white/20 text-white' 
                            : 'bg-gray-200 text-gray-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-300 transition-colors">
            Zobacz więcej projektów
          </button>
        </div>
      </div>
    </section>
  )
}
