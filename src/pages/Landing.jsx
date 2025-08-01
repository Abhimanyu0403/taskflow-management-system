import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // If user is logged in, redirect to appropriate dashboard
  if (user) {
    const userRole = localStorage.getItem("userRole");
    const redirectPath = userRole === "admin" ? "/admin/dashboard" : "/user/dashboard";
    navigate(redirectPath);
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-200 to-white text-gray-900">
      {/* Hero Section with Login/Register Focus */}
      <div className="relative flex flex-col items-center justify-center text-center py-20 px-6">
        <motion.h1
          className="text-6xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Welcome to <span className="block">TaskFlow</span>
        </motion.h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Boost productivity, streamline workflow, and collaborate in real-time.
        </p>
        
        {/* Login/Register Buttons */}
        <motion.div 
          className="mt-8 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-md shadow-md hover:opacity-90 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-3 border-2 border-indigo-500 text-indigo-600 font-semibold rounded-md hover:bg-indigo-50 transition"
          >
            Register
          </button>
        </motion.div>
      </div>

      {/* Dashboard Panel Section - This is the main dashboard that logged out users see */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
              📊 Dashboard Panel
            </h2>
            <p className="text-center text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              This is your dashboard panel. Login to access full features and manage your tasks.
            </p>
            
            {/* Dashboard Layout */}
            <div className="bg-white rounded-xl shadow-2xl p-8 max-w-6xl mx-auto">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg">
                  <h3 className="text-2xl font-bold">12</h3>
                  <p className="text-blue-100">Active Tasks</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg">
                  <h3 className="text-2xl font-bold">8</h3>
                  <p className="text-green-100">Completed</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg">
                  <h3 className="text-2xl font-bold">85%</h3>
                  <p className="text-purple-100">Progress</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg">
                  <h3 className="text-2xl font-bold">3</h3>
                  <p className="text-orange-100">Overdue</p>
                </div>
              </div>
              
              {/* Task Management Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">To Do</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded border-l-4 border-blue-500">
                      <p className="text-sm text-gray-600">Review project proposal</p>
                    </div>
                    <div className="bg-white p-3 rounded border-l-4 border-blue-500">
                      <p className="text-sm text-gray-600">Update documentation</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">In Progress</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded border-l-4 border-yellow-500">
                      <p className="text-sm text-gray-600">Design user interface</p>
                    </div>
                    <div className="bg-white p-3 rounded border-l-4 border-yellow-500">
                      <p className="text-sm text-gray-600">Code review</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Completed</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded border-l-4 border-green-500">
                      <p className="text-sm text-gray-600">Setup development environment</p>
                    </div>
                    <div className="bg-white p-3 rounded border-l-4 border-green-500">
                      <p className="text-sm text-gray-600">Team meeting</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recent Activity */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    "Task 'Update website design' completed",
                    "New task 'Review quarterly report' assigned",
                    "Team meeting scheduled for tomorrow",
                    "Project 'Mobile app development' updated"
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Login Prompt */}
              <div className="text-center p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Ready to access full features?
                </h3>
                <p className="text-gray-600 mb-4">
                  Login or register to manage your tasks, track progress, and collaborate with your team.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => navigate("/login")}
                    className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition"
                  >
                    Login Now
                  </button>
                  <button
                    onClick={() => navigate("/signup")}
                    className="px-6 py-2 border border-indigo-600 text-indigo-600 font-semibold rounded-md hover:bg-indigo-50 transition"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">✨ Features That Power Your Productivity</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { title: "Task Management", description: "Create, organize, and prioritize tasks efficiently." },
              { title: "Time Tracking", description: "Monitor task time and boost productivity." },
              { title: "Team Collaboration", description: "Work together seamlessly on shared projects." },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-semibold text-gray-800">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">❓ Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { question: "Is TaskFlow free to use?", answer: "Yes! TaskFlow offers a free plan with core features." },
              { question: "Can I use TaskFlow for my team?", answer: "Absolutely! TaskFlow supports team collaboration." },
              { question: "How can I get support?", answer: "You can contact us via email or our support center." },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-md cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-semibold text-gray-800 flex justify-between">
                  {faq.question}
                  <span>{activeFAQ === index ? "−" : "+"}</span>
                </h3>
                {activeFAQ === index && <p className="mt-2 text-gray-600">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-16 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Workflow?</h2>
          <p className="text-xl mb-8 text-indigo-100">
            Join thousands of users who have already improved their productivity with TaskFlow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/signup")}
              className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-md hover:bg-gray-100 transition"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-indigo-600 transition"
            >
              Login to Your Account
            </button>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.div
        className="fixed bottom-10 right-10 bg-indigo-500 text-white p-3 rounded-full cursor-pointer"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
      >
        ↑
      </motion.div>
    </div>
  );
};

export default Landing;
