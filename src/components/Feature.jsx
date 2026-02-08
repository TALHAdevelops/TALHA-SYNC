const Feature = ({ icon, title, description, color, darkMode }) => {
  const colorClasses = {
    indigo: 'from-indigo-500 to-indigo-600 group-hover:shadow-indigo-500/30',
    purple: 'from-purple-500 to-purple-600 group-hover:shadow-purple-500/30',
    pink: 'from-pink-500 to-pink-600 group-hover:shadow-pink-500/30',
    blue: 'from-blue-500 to-blue-600 group-hover:shadow-blue-500/30',
  };

  return (
    <div className={`group p-6 rounded-2xl transition-all duration-300 hover:scale-105 cursor-pointer ${
      darkMode
        ? 'bg-gray-900/50 border border-gray-800 hover:border-gray-700 hover:bg-gray-900'
        : 'bg-white border border-gray-100 hover:border-gray-200 shadow-lg hover:shadow-xl'
    }`}>
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
        <span className="text-white text-2xl">{icon}</span>
      </div>

      {/* Title */}
      <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h3>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {description}
      </p>

      {/* Learn more link */}
      <div className={`mt-4 flex items-center gap-2 text-sm font-medium transition-colors ${
        darkMode ? 'text-indigo-400 group-hover:text-indigo-300' : 'text-indigo-600 group-hover:text-indigo-700'
      }`}>
        Learn more
        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};

export default Feature;
