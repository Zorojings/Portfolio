import Sidebar from '../components/Sidebar';

export default function Achievements() {
  return (
    // Added dark theme
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      <Sidebar current="/achievements" />
      
      {/* --- FIX IS HERE --- */}
      <main className="ml-0 md:ml-64 w-full min-h-screen overflow-x-hidden">
        <section className="container py-16 px-4 md:py-24">
          
          {/* --- FIX IS HERE: Cleaned up card classes --- */}
          <div className="card">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-10">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Achievements</span>
            </h2>
            <ul className="mt-4 list-disc ml-5 text-lg text-gray-300 space-y-2">
              <li>Built multiple apps and projects using modern tools</li>
              <li>Focus on clean UI/UX and secure backend integration</li>
              {/* Add more achievements here */}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}