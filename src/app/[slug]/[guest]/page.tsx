import { notFound } from "next/navigation";
import { fetchInvitationBySlug } from "@/lib/api";
import { InvitationTemplate } from "@/components/templates/InvitationTemplate";

export default async function GuestInvitationPage({
  params,
}: {
  params: Promise<{ slug: string; guest: string }>;
}) {
  const { slug, guest } = await params;
  const invitation = await fetchInvitationBySlug(slug, guest);

  if (!invitation) {
    notFound();
  }

  return <InvitationTemplate invitation={invitation} />;
}
