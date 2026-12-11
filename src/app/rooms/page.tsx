import type { Metadata } from "next";
import MyRooms from "@/components/MyRooms";

export const metadata: Metadata = { title: "Your rooms · Secret Santa" };

export default function Page() {
  return <MyRooms />;
}
