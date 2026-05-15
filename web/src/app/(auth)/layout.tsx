export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-gray-50 text-gray-900">
      <div className="mx-auto flex min-h-dvh w-full max-w-md items-center px-6 py-12">
        <div className="w-full rounded-2xl border bg-white p-6 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}

