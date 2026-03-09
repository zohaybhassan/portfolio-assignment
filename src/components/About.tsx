import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Database, TrendingUp } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const strengths = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Building robust, scalable applications with modern technologies',
    },
    {
      icon: Database,
      title: 'CRM Optimization',
      description: 'Streamlining business processes and customer relationships',
    },
    {
      icon: TrendingUp,
      title: 'Data-Driven Decision Making',
      description: 'Leveraging analytics to drive measurable business growth',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gray-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            With a background in Machine Learning (Python) and Salesforce Development, I specialize in building digital solutions that aren't just functional, but scalable and data-driven. My approach combines technical precision with a strategic marketing mindset, ensuring every line of code serves a clear business objective.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {strengths.map((strength, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                <strength.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{strength.title}</h3>
              <p className="text-gray-400 leading-relaxed">{strength.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
