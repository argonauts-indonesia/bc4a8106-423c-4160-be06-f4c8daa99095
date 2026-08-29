export interface JsonLdProps {
  data: Record<string, unknown>;
  testId?: string;
}

export function JsonLd({ data, testId = "json-ld" }: JsonLdProps) {
  const serialized = JSON.stringify(data).replace(/</g, "\u003c");

  return (
    <script
      dangerouslySetInnerHTML={{ __html: serialized }}
      data-testid={testId}
      type="application/ld+json"
    />
  );
}
