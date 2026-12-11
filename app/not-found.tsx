
import Link from "next/link";
import { AlertCircle, ArrowLeft, Home } from "lucide-react";
import GoBackButton from "@/components/go-back-button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
          <AlertCircle className="h-10 w-10 text-primary" />
        </div>

        <h1 className="text-7xl font-bold tracking-tight">404</h1>

        <h2 className="mt-4 text-2xl font-semibold">
          Page Not Found
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          Sorry, the page you're looking for doesn't exist or may have been moved.
          Please check the URL or return to your dashboard.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            <Home className="h-4 w-4" />
            Go to Dashboard
          </Link>

          <GoBackButton />
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          TaskFlow · Project Management
        </p>
      </div>
    </main>
  );
}
