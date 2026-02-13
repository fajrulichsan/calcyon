// components/Copyright.tsx
export default function Copyright({
    owner = "Lussy Midani Rizki",
    message = "All rights reserved.",
    className = "",
  }: {
    owner?: string;
    message?: string;
    className?: string;
  }) {
    const year = new Date().getFullYear();
  
    return (
      <div className={`w-full flex justify-center bg-white`}>
        <p className="text-xs text-gray-500 mt-2">
          © {year} {owner}. {message}
        </p>
      </div>
    );
  }
  