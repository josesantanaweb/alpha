import { getHomePageData } from "@/modules/home/actions";
import { Home } from "@/modules/home/components";

// Next.js requires a statically analyzable literal for route revalidation.
export const revalidate = 300;

export default async function HomePage() {
  const result = await getHomePageData();

  if (!result.success) {
    throw new Error(result.message);
  }

  const data = JSON.parse(JSON.stringify(result.data));

  return <Home {...data} />;
}
