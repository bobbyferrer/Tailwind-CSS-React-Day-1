export default function Skills() {
  return (
    // 1. Section with grid layout
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
      {/* 2. Card 1 */}
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <h3 className="text-xl font-semibold mb-2">React</h3>
        <p className="text-gray-600">Build interactive UIs with components.</p>
      </div>
      {/* 3. Card 2 */}
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <h3 className="text-xl font-semibold mb-2">Tailwind</h3>
        <p className="text-gray-600">Style rapidly with utility classes.</p>
      </div>
      {/* 4. Card 3 */}
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <h3 className="text-xl font-semibold mb-2">JavaScript</h3>
        <p className="text-gray-600">Logic, APIs, and interactivity.</p>
      </div>
    </section>
  );
}
