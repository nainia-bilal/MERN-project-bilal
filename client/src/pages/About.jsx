export default function About() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">About Us</h1>

      <div className="grid grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            We believe in making authentication simple, secure, and accessible
            to everyone. Our platform provides a complete solution for MERN
            stack applications.
          </p>

          <h2 className="text-2xl font-bold mb-4 mt-8">Technology Stack</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>MongoDB - NoSQL Database</li>
            <li>Express.js - Web Framework</li>
            <li>React - Frontend Library</li>
            <li>Node.js - Runtime Environment</li>
            <li>JWT - Authentication</li>
            <li>bcryptjs - Password Hashing</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                Enterprise-grade security with bcryptjs password hashing
              </span>
            </li>
            <li className="flex gap-4">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                JWT-based authentication for stateless operations
              </span>
            </li>
            <li className="flex gap-4">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                Responsive design built with Tailwind CSS
              </span>
            </li>
            <li className="flex gap-4">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                Full-stack solution with backend and frontend
              </span>
            </li>
            <li className="flex gap-4">
              <span className="text-2xl">✓</span>
              <span className="text-gray-700">
                Easy integration with existing projects
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
