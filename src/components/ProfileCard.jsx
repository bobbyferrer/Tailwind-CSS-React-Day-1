export default function ProfileCard() {
  return (
    <div className="bg-white dark:bg-gray-700 p-24 my-24 rounded-lg shadow-md text-center max-w-xs mx-auto">
      <img
        src="https://avatars.githubusercontent.com/u/43059776?v=4"
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        John Doe
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Web Developer & React Enthusiast
      </p>
      <div className="flex justify-center space-x-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Follow
        </button>
        <button className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
          Message
        </button>
      </div>
    </div>
  );
}
