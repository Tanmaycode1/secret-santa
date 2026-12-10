import type { Metadata } from "next";
import { Suspense } from "react";
import Room from "@/components/Room";

export const metadata: Metadata = {
  title: "You're invited · Secret Santa",
  description: "Join this Secret Santa room: add your name, address and phone number.",
};

async function RoomLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Room roomId={id.toLowerCase()} />;
}

export default function RoomPage({ params }: PageProps<"/r/[id]">) {
  return (
    <Suspense>
      <RoomLoader params={params} />
    </Suspense>
  );
}
