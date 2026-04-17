interface Props {
  number: string;
  label: string;
  title: React.ReactNode;
  description?: string;
}

export function SectionHeader({ number, label, title, description }: Props) {
  return (
    <div className="reveal mb-14 max-w-3xl">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-sm text-primary">{number}.</span>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
          {label}
        </span>
        <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-primary/50 to-transparent" />
      </div>
      <h2 className="text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-muted-foreground text-lg">{description}</p>
      )}
    </div>
  );
}
