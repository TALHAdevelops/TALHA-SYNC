import Feature from './Feature';
import { HiLightningBolt, HiUserGroup, HiChartBar, HiShieldCheck } from 'react-icons/hi';

const Features = ({ darkMode }) => {
  const featuresData = [
    {
      icon: <HiLightningBolt />,
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized infrastructure. Tasks load instantly, keeping your team productive.',
      color: 'indigo',
    },
    {
      icon: <HiUserGroup />,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with real-time updates, comments, and notifications. Everyone stays in sync, always.',
      color: 'purple',
    },
    {
      icon: <HiChartBar />,
      title: 'Advanced Analytics',
      description: 'Get actionable insights with powerful dashboards. Track progress, identify bottlenecks, and make data-driven decisions.',
      color: 'pink',
    },
    {
      icon: <HiShieldCheck />,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption, SSO integration, and compliance certifications keep your data safe and secure.',
      color: 'blue',
    },
  ];

  return (
    <section id="features" className={`py-20 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 ${
            darkMode
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
              : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
          }`}>
            Features
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              succeed
            </span>
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Powerful features designed to help your team work smarter, not harder.
            From task management to analytics, we've got you covered.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresData.map((feature, index) => (
            <Feature
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
              darkMode={darkMode}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 p-8 rounded-2xl text-center ${
          darkMode
            ? 'bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-indigo-500/20'
            : 'bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100'
        }`}>
          <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Ready to boost your productivity?
          </h3>
          <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Join thousands of teams already using TalhaFlow
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30"
          >
            Get Started Free
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
