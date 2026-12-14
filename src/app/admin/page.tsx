import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin/request-auth";

export default async function AdminIndexPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/applications");
  }
  redirect("/admin/login");
}
