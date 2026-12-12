import Link from "next/link";
import { Icon } from "../ui";
export function CheckoutActions({
  back,
  backText,
  submitText,
}: {
  back: string;
  backText: string;
  submitText: string;
}) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-2 md:gap-2">
      <Link
        href={back}
        className="text-brand hover:underline inline-flex items-center gap-1 max-md:min-h-10 max-md:justify-center"
      >
        <Icon name="left" />
        {backText}
      </Link>
      <button className="button max-md:row-start-1" type="submit">
        {submitText}
      </button>
    </div>
  );
}
