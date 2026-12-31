interface StepCardProps {
  step: string;
  title: string;
  description: string;
}

export function StepCard({ step, title, description }: StepCardProps) {
  return (
    <article className="border border-(--border-color) border-t-2 border-t-(--accent-color) bg-white/70 p-5">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-(--surface-color) text-sm font-semibold text-(--accent-color)">{step}</span>
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-(--dark-brown)">{title}</h3>
        <p className="mt-2 leading-6 text-(--light-brown)">{description}</p>
      </div>
    </article>
  );
}
export function UseCard({ step, title, description }: StepCardProps) {
  return <StepCard step={step} title={title} description={description} />;
}
