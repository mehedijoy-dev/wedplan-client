import ServiceForm from "@/components/dashboard/ServiceForm";

export default function AddServicePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Add <span className="text-accent">Service</span>
        </h1>
        <p className="text-sm text-zinc-400 font-light mt-1">
          New services are reviewed by an admin before they appear publicly.
        </p>
      </div>
      <ServiceForm />
    </div>
  );
}
