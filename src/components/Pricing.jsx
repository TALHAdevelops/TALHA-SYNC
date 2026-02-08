import { HiCheck, HiStar } from 'react-icons/hi';

const PricingCard = ({ plan, darkMode }) => {
  const { name, price, period, description, features, popular, buttonText } = plan;

  return (
    <div className={`relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
      popular
        ? darkMode
          ? 'bg-gradient-to-b from-indigo-900/50 to-purple-900/50 border-2 border-indigo-500'
          : 'bg-gradient-to-b from-indigo-50 to-purple-50 border-2 border-indigo-500 shadow-xl'
        : darkMode
          ? 'bg-gray-900 border border-gray-800 hover:border-gray-700'
          : 'bg-white border border-gray-200 hover:border-gray-300 shadow-lg'
    }`}>
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium flex items-center gap-1">
          <HiStar className="text-yellow-300" />
          Most Popular
        </div>
      )}

      {/* Plan name */}
      <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        {name}
      </h3>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-2">
        <span className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {price}
        </span>
        <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          /{period}
        </span>
      </div>

      {/* Description */}
      <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {description}
      </p>

      {/* CTA Button */}
      <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 mb-6 cursor-pointer ${
        popular
          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg hover:shadow-indigo-500/30'
          : darkMode
            ? 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200'
      }`}>
        {buttonText}
      </button>

      {/* Features */}
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
              popular
                ? 'bg-indigo-500 text-white'
                : darkMode
                  ? 'bg-gray-800 text-indigo-400'
                  : 'bg-indigo-100 text-indigo-600'
            }`}>
              <HiCheck className="w-3 h-3" />
            </div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Pricing = ({ darkMode }) => {
  const plans = [
    {
      name: 'Starter',
      price: '$0',
      period: 'month',
      description: 'Perfect for individuals and small projects',
      buttonText: 'Start Free',
      popular: false,
      features: [
        'Up to 5 team members',
        '10 projects',
        '5GB storage',
        'Basic analytics',
        'Email support',
      ],
    },
    {
      name: 'Professional',
      price: '$29',
      period: 'month',
      description: 'Best for growing teams and businesses',
      buttonText: 'Start Free Trial',
      popular: true,
      features: [
        'Up to 25 team members',
        'Unlimited projects',
        '100GB storage',
        'Advanced analytics',
        'Priority support',
        'Custom integrations',
        'API access',
      ],
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: 'month',
      description: 'For large organizations with custom needs',
      buttonText: 'Contact Sales',
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited everything',
        '1TB storage',
        'Custom analytics',
        '24/7 dedicated support',
        'Advanced security',
        'SLA guarantee',
        'Custom training',
      ],
    },
  ];

  return (
    <section id="pricing" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 ${
            darkMode
              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
              : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
          }`}>
            Pricing
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Simple, transparent{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              pricing
            </span>
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} darkMode={darkMode} />
          ))}
        </div>

        {/* Trust badges */}
        <div className={`mt-16 text-center ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
          <p className="text-sm mb-4">Trusted by 50,000+ teams worldwide</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50">
            {['Google', 'Microsoft', 'Airbnb', 'Spotify', 'Netflix'].map((company, index) => (
              <span key={index} className="text-lg font-bold">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
