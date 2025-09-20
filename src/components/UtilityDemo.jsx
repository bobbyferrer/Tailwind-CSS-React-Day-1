export default function UtilityDemo() {
  return (
    <section id="utilities" className="p-10 bg-gray-50 dark:bg-gray-800">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Tailwind Utility Class Demo
      </h2>

      {/* 1. Spacing Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">1. Spacing (p-4, m-4)</h3>
        <div className="bg-blue-500 text-white p-4 m-4 rounded">
          I have padding and margin!
        </div>
      </div>

      {/* 2. Typography Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">
          2. Typography (text-xl, font-bold)
        </h3>
        <p className="text-sm">Small text</p>
        <p className="text-lg">Large text</p>
        <p className="text-xl font-bold">Extra large bold text</p>
      </div>

      {/* 3. Colors Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">3. Colors (bg, text)</h3>
        <button className="bg-green-500 text-white px-4 py-2 rounded mr-2">
          Success
        </button>
        <button className="bg-red-500 text-white px-4 py-2 rounded">
          Danger
        </button>
      </div>

      {/* 4. Flexbox Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">
          4. Flexbox (flex, justify, items)
        </h3>
        <div className="flex justify-between items-center bg-gray-200 p-4 rounded">
          <div className="bg-blue-400 text-white px-4 py-2 rounded">Box 1</div>
          <div className="bg-blue-600 text-white px-4 py-2 rounded">Box 2</div>
          <div className="bg-blue-800 text-white px-4 py-2 rounded">Box 3</div>
        </div>
      </div>

      {/* 5. Grid Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">5. Grid (grid-cols-3, gap-4)</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-purple-500 text-white p-4 rounded">1</div>
          <div className="bg-purple-500 text-white p-4 rounded">2</div>
          <div className="bg-purple-500 text-white p-4 rounded">3</div>
        </div>
      </div>

      {/* 6. Borders & Shadows Example */}
      <div className="mb-6 p-4 bg-white dark:bg-gray-700 rounded-lg shadow">
        <h3 className="font-semibold mb-2">6. Borders & Shadows</h3>
        <div className="p-4 border-2 border-dashed border-gray-400 rounded-lg shadow-md">
          I have a border and a shadow!
        </div>
      </div>
    </section>
  );
}
