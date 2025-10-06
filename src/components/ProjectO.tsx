import { Play } from 'lucide-react';

export const ProjectO = () => {
  return (
    <section id="project-o" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="text-sm text-gray-600 mb-4 tracking-wide">As simple as you want, as complex as you need</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Project-O Engine</h2>
          </div>
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Project O is an AI-powered engine designed to turn complex data into actionable intelligence. Built with
              scalability and adaptability at its core, it serves as the foundation for industry-specific solutions across
              tax, customs, banking, and compliance. By combining automation, advanced analytics, and language understanding,
              Project O enables organizations to make faster, smarter, and more confident decisions.
            </p>
            <button className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors">
              Book a Demo
            </button>
          </div>
        </div>

        <div className="relative aspect-video bg-gray-700 rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-gray-800/80 rounded-full p-8 cursor-pointer hover:bg-gray-800 transition-colors">
              <Play size={48} className="text-white" fill="white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
