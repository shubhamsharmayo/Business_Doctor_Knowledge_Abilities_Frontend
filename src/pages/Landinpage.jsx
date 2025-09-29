import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Upload,
  FileSpreadsheet,
  Zap,
  Shield,
  Clock,
  Download,
  ChevronRight,
  CheckCircle,
  BarChart3,
  Sparkles,
} from "lucide-react";

export default function LandingPage() {

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              ⚡ Fast & Secure Processing
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              Generate Professional Training Courses with AI
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Transform your ability & knowledge statements into complete course
              materials in minutes.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to= {"/home"}
                className="bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Get Started Free
                <ChevronRight className="ml-2" size={20} />
              </Link>
              <button className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-4 rounded-xl hover:bg-indigo-50 transition flex items-center justify-center font-semibold">
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                No credit card required
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                Instant processing
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden p-6 border border-gray-200">
                <div className="border-3 border-dashed border-indigo-300 rounded-xl p-8 text-center bg-indigo-50 h-full flex flex-col items-center justify-center">
                  <Upload className="w-16 h-16 text-indigo-500 mb-4" />
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    Drop your file here
                  </p>
                  <p className="text-sm text-gray-500">CSV, XLSX, XLS</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-64 h-32 bg-green-500 rounded-xl shadow-xl p-4 border-4 border-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-medium">
                      Processing Complete!
                    </p>
                    <p className="text-green-100 text-xs">Ready to download</p>
                  </div>
                  <Download className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                10K+
              </div>
              <p className="text-gray-600">Files Processed</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                &lt;30s
              </div>
              <p className="text-gray-600">Average Processing Time</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">
                99.9%
              </div>
              <p className="text-gray-600">Uptime</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-indigo-600 mb-2">5K+</div>
              <p className="text-gray-600">Happy Users</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to process your data files efficiently and
              securely
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Lightning Fast
              </h3>
              <p className="text-gray-600">
                Process your files in seconds with our optimized backend
                infrastructure. No more waiting around.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Secure & Private
              </h3>
              <p className="text-gray-600">
                Your data is encrypted and never stored. We process and delete
                immediately after download.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <FileSpreadsheet className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Multiple Formats
              </h3>
              <p className="text-gray-600">
                Support for CSV, XLSX, and XLS files. Upload any spreadsheet
                format you work with.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Real-time Progress
              </h3>
              <p className="text-gray-600">
                Track your file processing with live progress bars and status
                updates at every step.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                <Download className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Instant Download
              </h3>
              <p className="text-gray-600">
                Get your processed files as a convenient ZIP archive ready to
                download immediately.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Smart Processing
              </h3>
              <p className="text-gray-600">
                Advanced algorithms automatically optimize and process your data
                for best results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Simple, fast, and efficient in just 3 steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Upload Your File
              </h3>
              <p className="text-gray-600">
                Drag and drop your CSV or Excel file, or click to browse from
                your computer.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Click Process
              </h3>
              <p className="text-gray-600">
                Hit the process button and watch the real-time progress as we
                handle your data.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                Download Results
              </h3>
              <p className="text-gray-600">
                Get your processed files in a ZIP archive ready to use
                immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Data?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of users who are already processing their files
            faster and smarter.
          </p>
          <button className="bg-white text-indigo-600 px-10 py-4 rounded-xl hover:bg-gray-100 transition font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Start Processing Now
            <ChevronRight className="inline ml-2" size={24} />
          </button>
          <p className="mt-6 text-sm opacity-75">
            No registration required • Free to use • Instant results
          </p>
        </div>
      </section>

      {/* Footer */}
    </div>
  );
}
