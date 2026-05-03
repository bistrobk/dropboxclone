// src/components/Header.tsx
import Navbar from "./Navbar";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <>
      <Navbar />
      <div className="px-6 pt-8 pb-6 border-b bg-muted/40">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-muted-foreground text-sm mt-1">{subtitle}</p>
        )}
      </div>
    </>
  );
}