import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Header from "@/components/Header";

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  return (
    <>
      <Header
        title={`Welcome, ${user?.firstName || "User"}!`}
        subtitle="Start uploading files or manage your storage."
      />
      <main className="p-6">
        {/* Upload UI and file list will go here */}
      </main>
    </>
  );
}