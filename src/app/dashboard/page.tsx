import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import DropzoneUploader from "@/components/DropzoneUploader";

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/sign-in");
  }

  const firstName = user.firstName || "User";

  return (
    <>
      <Header
        title={`Welcome, ${firstName}!`}
        subtitle="Let’s get started by uploading a file 📁"
      />
      <main className="p-6">
        <DropzoneUploader />
      </main>
    </>
  );
}