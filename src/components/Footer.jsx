// 6 Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="container mx-auto text-center space-y-3">
        <p>© {new Date().getFullYear()} Bobby Ferrer. All rights reserved.</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-blue-500">
            GitHub
          </a>
          <a href="#" className="hover:text-blue-500">
            LinkedIn
          </a>
          <a href="#" className="hover:text-blue-500">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
