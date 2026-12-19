import { notFound } from "next/navigation";
import { fetchInvitationBySlug } from "@/lib/api";
import { InvitationTemplate } from "@/components/templates/InvitationTemplate";

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string; guest?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const guestParam = query.guest || query.to;

  const invitation = await fetchInvitationBySlug(slug, guestParam);

  if (!invitation) {
    notFound();
  }

  return <InvitationTemplate invitation={invitation} />;
}
