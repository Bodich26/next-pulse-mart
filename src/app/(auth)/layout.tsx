import { Container } from "@/shared";

interface AuthLayoutProps {
  children: React.ReactNode;
}
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-custom-bg text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground">
      <header></header>
      <main>
        <Container className="space-y-24 pt-10">
          <div className="mb-3 m-auto max-w-[1000px] grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {children}
          </div>
        </Container>
      </main>
      <footer></footer>
    </div>
  );
}
