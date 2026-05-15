import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
      <p className="text-sm text-gray-600">Email: {session?.user?.email}</p>
    </div>
  );
}

