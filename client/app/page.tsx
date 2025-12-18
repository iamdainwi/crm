import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Welcome to the Home Page</h1>
      <Link href="/dashboard" passHref>
        <Button className="cursor-pointer">Go to dashboard</Button>
      </Link>
    </main>
  );
}
