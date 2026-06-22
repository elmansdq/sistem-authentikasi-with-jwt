export default function Footer() {
  return (
    <footer className="w-full bg-white border-t mt-auto py-4 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Admin Dashboard. All rights reserved.
    </footer>
  );
}