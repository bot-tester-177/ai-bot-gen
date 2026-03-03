import React from "react";

export interface BotCardProps {
  name: string;
  description: string;
  status?: "draft" | "active";
}

export function BotCard({ name, description, status = "draft" }: BotCardProps) {
  return (
    <article className="rounded-lg border p-4">
      <header className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-semibold">{name}</h3>
        <span className="text-xs uppercase tracking-wide text-gray-500">{status}</span>
      </header>
      <p className="text-sm text-gray-600">{description}</p>
    </article>
  );
}
