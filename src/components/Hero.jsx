import { HiArrowRight, HiPlay } from 'react-icons/hi';
import { BsStars } from 'react-icons/bs';

const Hero = ({ darkMode }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30 animate-float ${
          darkMode ? 'bg-indigo-600' : 'bg-indigo-400'
        }`} />
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20 animate-float ${
          darkMode ? 'bg-purple-600' : 'bg-purple-400'
        }`} style={{ animationDelay: '-3s' }} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10 ${
          darkMode ? 'bg-indigo-500' : 'bg-indigo-300'
        }`} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-slide-up">
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${
              darkMode
                ? 'bg-indigo-500/10 border border-indigo-500/20'
                : 'bg-indigo-50 border border-indigo-100'
            }`}>
              <BsStars className="text-indigo-500" />
              <span className={`text-sm font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                New: AI-Powered Workflows
              </span>
            </div>

            {/* Heading */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Streamline Your
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                Team Workflow
              </span>
            </h1>

            {/* Description */}
            <p className={`text-lg sm:text-xl mb-8 max-w-xl ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              TalhaFlow brings your team together with intelligent task management,
              real-time collaboration, and powerful automation tools.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
              >
                Start Free Trial
                <HiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#features"
                className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
                    : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-lg'
                }`}
              >
                <HiPlay className="text-indigo-500" />
                Watch Demo
              </a>
            </div>

            {/* Stats */}
            <div className={`flex flex-wrap gap-8 mt-12 pt-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              {[
                { value: '50K+', label: 'Active Teams' },
                { value: '99.9%', label: 'Uptime' },
                { value: '4.9/5', label: 'User Rating' },
              ].map((stat, index) => (
                <div key={index}>
                  <div className={`text-2xl sm:text-3xl font-bold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Floating cards illustration */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px]">
              {/* Main card */}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 p-6 rounded-2xl shadow-2xl animate-float ${
                darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white'
              }`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    J
                  </div>
                  <div>
                    <div className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      John Doe
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Product Manager
                    </div>
                  </div>
                </div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  "TalhaFlow has transformed how our team collaborates. We've increased productivity by 40%!"
                </div>
              </div>

              {/* Floating card 1 */}
              <div className={`absolute top-8 right-8 p-4 rounded-xl shadow-lg animate-float ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`} style={{ animationDelay: '-2s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    12 tasks completed
                  </span>
                </div>
              </div>

              {/* Floating card 2 */}
              <div className={`absolute bottom-16 left-4 p-4 rounded-xl shadow-lg animate-float ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`} style={{ animationDelay: '-4s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">
                    +5
                  </div>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Team members online
                  </span>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-2 border-indigo-500/20" />
              <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full border-2 border-purple-500/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
