export interface WordmarkProps {
  name: string;
}

export function Wordmark({ name }: WordmarkProps) {
  return (
    <span className="font-display text-2xl leading-none tracking-tight text-foreground">
      {name}
      <span className="text-brand">.</span>
    </span>
  );
}
