import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  console.log("What a beautiful day!!");

  return (
    <div className="flex flex-col items-center h-screen">
      <h1 className="text-3xl font-bold">Welcome to our App</h1>
      <Button>
        <Link href="/auth/login">Sign in</Link>
      </Button>
    </div>
  );
}
