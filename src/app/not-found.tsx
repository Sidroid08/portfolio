import { LinkButton } from "@/components/Button";
import { ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-content flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-sm font-semibold text-accent-600">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-navy-600">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <div className="mt-8">
        <LinkButton href="/" variant="primary">
          <ArrowLeftIcon width={18} height={18} />
          Back to home
        </LinkButton>
      </div>
    </div>
  );
}
