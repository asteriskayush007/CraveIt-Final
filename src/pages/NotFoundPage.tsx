import { EmptyState } from "@/components/ui/EmptyState";
import { NotFoundArt } from "@/components/ui/Illustrations";

export default function NotFoundPage() {
  return (
    <EmptyState
      art={<NotFoundArt className="max-w-[300px]" />}
      title="Ye page biryani ki tarah gayab ho gaya"
      text="Link galat hai ya page ab nahi raha. Home pe khana abhi bhi garam hai."
      action={{ label: "Home chalo", to: "/" }}
      className="py-24"
    />
  );
}
