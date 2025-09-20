export default function Hero() {
  return (
    // 1. Hero with gradient background
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-purple-900 to-purple-600 text-white">
      {/* 2. Big heading */}
      <h2 className="text-4xl font-bold mb-4">Hi, I'm Bobby</h2>
      {/* 3. Subtext */}
      <p className="text-lg mb-6 max-w-xl">
        I’m a Web Dev Trainer, and I’ll show you how to use React + Tailwind to
        build awesome UIs.
      </p>
      {/* 4. CTA Button */}
      <button className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200">
        View My Work
      </button>
    </section>
  );
}
