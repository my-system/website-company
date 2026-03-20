export default function About() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-8">
          About Our Company
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          Building the future since 2020
        </p>
        
        {/* Company Profile Section */}
        <section className="mb-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Founded in 2020, we started with a simple mission: to help businesses 
              transform their digital presence through innovative technology solutions.
            </p>
          </div>
        </section>
        {/* Statistics Section */}
<section className="mb-20">
  <div className="grid md:grid-cols-4 gap-8">
    <div className="text-center p-6 bg-white rounded-lg shadow-lg">
      <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
      <div className="text-gray-600">Happy Clients</div>
    </div>
    <div className="text-center p-6 bg-white rounded-lg shadow-lg">
      <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
      <div className="text-gray-600">Projects Completed</div>
    </div>
    <div className="text-center p-6 bg-white rounded-lg shadow-lg">
      <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
      <div className="text-gray-600">Team Members</div>
    </div>
    <div className="text-center p-6 bg-white rounded-lg shadow-lg">
      <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
      <div className="text-gray-600">Countries Served</div>
    </div>
  </div>
</section>
{/* Timeline Section */}
<section className="mb-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl font-bold text-gray-900 mb-6">
      Our Journey
    </h2>
    <p className="text-lg text-gray-600">
      Key milestones in our company history
    </p>
  </div>
  
  <div className="max-w-4xl mx-auto">
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200"></div>
      
      {/* Timeline Items */}
      <div className="space-y-12">
        <div className="flex items-center">
          <div className="flex-1 text-right pr-8">
            <h3 className="text-xl font-semibold text-gray-900">2020</h3>
            <p className="text-gray-600">Company founded with 5 team members</p>
          </div>
          <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow"></div>
          <div className="flex-1 pl-8"></div>
        </div>
        
        <div className="flex items-center">
          <div className="flex-1 pr-8"></div>
          <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow"></div>
          <div className="flex-1 pl-8">
            <h3 className="text-xl font-semibold text-gray-900">2021</h3>
            <p className="text-gray-600">Expanded to 20 team members, served 100+ clients</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <div className="flex-1 text-right pr-8">
            <h3 className="text-xl font-semibold text-gray-900">2022</h3>
            <p className="text-gray-600">Launched international operations</p>
          </div>
          <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow"></div>
          <div className="flex-1 pl-8"></div>
        </div>
        
        <div className="flex items-center">
          <div className="flex-1 pr-8"></div>
          <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow"></div>
          <div className="flex-1 pl-8">
            <h3 className="text-xl font-semibold text-gray-900">2023</h3>
            <p className="text-gray-600">Reached 500+ clients worldwide, team of 50+</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Team Section */}
<section className="mb-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl font-bold text-gray-900 mb-6">
      Meet Our Team
    </h2>
    <p className="text-lg text-gray-600">
      The talented people behind our success
    </p>
  </div>
  
  <div className="grid md:grid-cols-3 gap-8">
    <div className="text-center bg-white rounded-lg shadow-lg p-6">
      <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">John Doe</h3>
      <p className="text-primary-600 mb-3">CEO & Founder</p>
      <p className="text-gray-600 text-sm">
        Visionary leader with 15+ years of experience in tech innovation.
      </p>
    </div>
    
    <div className="text-center bg-white rounded-lg shadow-lg p-6">
      <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Jane Smith</h3>
      <p className="text-primary-600 mb-3">CTO</p>
      <p className="text-gray-600 text-sm">
        Technical expert specializing in scalable architecture and cloud solutions.
      </p>
    </div>
    
    <div className="text-center bg-white rounded-lg shadow-lg p-6">
      <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Mike Johnson</h3>
      <p className="text-primary-600 mb-3">Head of Design</p>
      <p className="text-gray-600 text-sm">
        Creative director passionate about user experience and modern design.
      </p>
    </div>
  </div>
</section>
      </div>
    </div>
  );
}
