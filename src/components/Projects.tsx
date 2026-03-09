import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Database, ExternalLink } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      icon: Brain,
      title: 'StressGuard',
      subtitle: 'Machine Learning Health-Tech Solution',
      objective: 'Health-tech monitoring',
      strategy: 'Real-time data processing',
      description:
        'A machine learning-based stress detection system using wearable sensor data to provide real-time health monitoring and insights.',
      technologies: ['Python', 'TensorFlow', 'IoT Integration', 'Data Analytics'],
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Database,
      title: 'Salesforce CRM Prototype',
      subtitle: 'Enterprise CRM Optimization',
      objective: 'Operational efficiency',
      strategy: 'Governor limit optimization',
      description:
        'Custom Apex implementation for bulkified data handling, designed to maximize performance while adhering to Salesforce governor limits.',
      technologies: ['Salesforce Apex', 'SOQL', 'Triggers', 'Batch Processing'],
      gradient: 'from-blue-600 to-cyan-500',
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Innovative solutions that demonstrate technical excellence and business impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className={`bg-gradient-to-br ${project.gradient} p-8`}>
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4">
                  <project.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-cyan-100 text-sm">{project.subtitle}</p>
              </div>

              <div className="p-8">
                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Objective</p>
                    <p className="text-white font-semibold">{project.objective}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Strategy</p>
                    <p className="text-white font-semibold">{project.strategy}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-gray-500 text-sm mb-3">Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-cyan-400 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold group">
                  View Details
                  <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
