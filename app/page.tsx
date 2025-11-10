import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <Button asChild ><Link href="/blog">Go to Blog</Link></Button>
    </div>
  );
}
