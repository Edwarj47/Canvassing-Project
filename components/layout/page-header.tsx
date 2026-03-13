type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {description ? <p className="max-w-3xl text-sm leading-6 text-slate-500">{description}</p> : null}
    </div>
  );
}

