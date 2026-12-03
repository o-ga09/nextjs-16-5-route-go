import type { Metadata } from "next";
import { ACTIONS, SITE } from "@/lib/messages";
import { NewRecapScreen } from "./_componets/new-recap-screen";

export const metadata: Metadata = {
  title: `${ACTIONS.post} | ${SITE.name}`,
};

export default function NewRecapPage() {
  return <NewRecapScreen />;
}
