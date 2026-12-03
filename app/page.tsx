import { listRecaps } from "@/lib/api";
import { HomeScreen } from "./_componets/home-screen";

export default async function Home() {
  const recaps = await listRecaps();
  return <HomeScreen recaps={recaps} />;
}
