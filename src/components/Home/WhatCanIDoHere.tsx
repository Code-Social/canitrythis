import React, { useId, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Heart, Star, Users } from 'lucide-react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  items: string[];
  isExpanded: boolean;
  onToggle: () => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  icon, 
  title, 
  description, 
  items, 
  isExpanded, 
  onToggle 
}) => {
  const panelId = useId();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-purple-200 dark:hover:border-purple-700/60 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none">
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full p-6 text-left hover:bg-gray-50/80 dark:hover:bg-gray-700/40 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-inset"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 border border-purple-100 dark:border-purple-800/40 flex items-center justify-center shrink-0 text-2xl icon-hover motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-105"
            >
              {icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-snug">{title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed">{description}</p>
            </div>
          </div>
          <div className="text-gray-400 dark:text-gray-500 shrink-0 mt-1" aria-hidden="true">
            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </div>
        </div>
      </button>
      
      {isExpanded && (
        <div
          id={panelId}
          className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/80 dark:bg-gray-900/40"
        >
          <ul className="mt-4 space-y-2.5">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="text-purple-600 dark:text-purple-400 mt-0.5 font-bold" aria-hidden="true">•</span>
                <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const WhatCanIDoHere: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(0);

  const handleCardToggle = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const features = [
    {
      icon: "✨",
      title: "Explore Real Challenges",
      description: "Browse challenges by domain, level, or tag. New to design? Try making a social media post. Learning SQL? Analyze a real dataset.",
      items: [
        "🎨 Design Challenges - Create logos, layouts, and visual content",
        "🧑‍💻 Development Tasks - Build apps, solve coding problems, debug issues",
        "✍️ Writing Prompts - Craft blog posts, documentation, and creative content",
        "📊 Data Projects - Analyze datasets, create visualizations, find insights",
        "🧠 Miscellaneous Skill Tests - Problem-solving, strategy, and creative thinking"
      ]
    },
    {
      icon: "🔒",
      title: "Login to Play",
      description: "Sign up to unlock the full experience and start building your skills portfolio.",
      items: [
        "Submit your solutions (GitHub link, screenshot, Google Doc, etc.)",
        "Receive feedback from the community",
        "Track your completed challenges and progress",
        "Build a portfolio of your work",
        "Connect with other learners and mentors"
      ]
    },
    {
      icon: "📈",
      title: "Levels and Tags",
      description: "Each challenge is carefully categorized to help you find the perfect fit for your skill level.",
      items: [
        "Difficulty levels: Easy, Medium, Hard",
        "Domain tags: Design, Dev, Writing, Data, and more",
        "Optional bonus missions to try something new",
        "Skill progression tracking",
        "Personalized recommendations based on your interests"
      ]
    },
    {
      icon: "💬",
      title: "Get and Give Feedback",
      description: "You can leave kind, constructive feedback on others' submissions — and get some back on yours. We're all learning here.",
      items: [
        "Receive constructive feedback from experienced community members",
        "Give helpful feedback to support other learners",
        "Learn from different approaches and perspectives",
        "Build meaningful connections through collaboration",
        "Celebrate each other's growth and achievements"
      ]
    },
    {
      icon: "🎯",
      title: "From Practice to Portfolio",
      description: "Start with low-stakes practice. As you grow, take on bigger, portfolio-worthy challenges.",
      items: [
        "Begin with simple, confidence-building exercises",
        "Progress to complex, real-world scenarios",
        "Build a showcase of your best work",
        "Demonstrate growth over time",
        "Prepare for job interviews and career opportunities"
      ]
    },
    {
      icon: "🧠",
      title: "Submit Your Own Challenge",
      description: "Built something cool or faced a real-world task? Submit it as a challenge for others to try.",
      items: [
        "Share interesting problems you've encountered",
        "Help others learn from your experiences",
        "Contribute to the community knowledge base",
        "Get recognition for your creative challenges",
        "Inspire others to think outside the box"
      ]
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-sm mb-5" aria-hidden="true">
            <span className="text-2xl">🌟</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text mb-4">
            What Can I Do Here?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover a world of hands-on learning opportunities designed to help you grow, 
            connect, and build real skills in a supportive community.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start mb-12">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              items={feature.items}
              isExpanded={expandedCard === index}
              onToggle={() => handleCardToggle(index)}
            />
          ))}
        </div>

        {/* Community Values Banner */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sm:p-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" aria-hidden="true" />
              <span className="text-lg font-semibold text-gray-900 dark:text-white">Built with Community Values</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="flex flex-col items-center p-5 bg-gradient-to-b from-purple-50 to-purple-50/40 dark:from-purple-900/25 dark:to-purple-900/10 border border-purple-100 dark:border-purple-800/40 rounded-xl">
              <div className="text-2xl mb-2" aria-hidden="true">🤝</div>
              <h3 className="font-semibold text-purple-900 dark:text-purple-200 mb-1">Inclusive</h3>
              <p className="text-sm text-purple-700 dark:text-purple-300 text-center leading-relaxed">
                Everyone is welcome, regardless of background or experience level
              </p>
            </div>
            
            <div className="flex flex-col items-center p-5 bg-gradient-to-b from-blue-50 to-blue-50/40 dark:from-blue-900/25 dark:to-blue-900/10 border border-blue-100 dark:border-blue-800/40 rounded-xl">
              <div className="text-2xl mb-2" aria-hidden="true">🌱</div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-1">Growth-Focused</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 text-center leading-relaxed">
                We celebrate progress, learning, and helping each other improve
              </p>
            </div>
            
            <div className="flex flex-col items-center p-5 bg-gradient-to-b from-green-50 to-green-50/40 dark:from-green-900/25 dark:to-green-900/10 border border-green-100 dark:border-green-800/40 rounded-xl">
              <div className="text-2xl mb-2" aria-hidden="true">✨</div>
              <h3 className="font-semibold text-green-900 dark:text-green-200 mb-1">Supportive</h3>
              <p className="text-sm text-green-700 dark:text-green-300 text-center leading-relaxed">
                Kind feedback, constructive criticism, and mutual encouragement
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 motion-safe:hover:scale-105 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
            >
              <Users className="h-5 w-5 mr-2" aria-hidden="true" />
              Join Our Community
            </button>
            
            <a 
              href="#code-of-conduct" 
              className="inline-flex items-center px-2 py-1 rounded-md text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <Star className="h-4 w-4 mr-2" aria-hidden="true" />
              Read Community Guidelines
              <ExternalLink className="h-4 w-4 ml-2" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="text-center p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">500+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active Challenges</div>
          </div>
          <div className="text-center p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">10K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Community Members</div>
          </div>
          <div className="text-center p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">50K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Solutions Shared</div>
          </div>
          <div className="text-center p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Positive Feedback</div>
          </div>
        </div>
      </div>
    </section>
  );
};