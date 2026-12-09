import { Container } from "@/shared";

interface AuthLayoutProps {
  children: React.ReactNode;
}
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-custom-bg text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground">
      <header></header>
      <main>
        <Container className="space-y-24 pt-10">{children}</Container>
      </main>
      <footer></footer>
    </div>
  );
}
