import { Button, Separator } from "@/shared";
import { Cpu, ShieldCheck } from "lucide-react";

export const LoginSso = () => {
  return (
    <>
      <div className="relative my-6 flex items-center justify-center">
        <Separator className="w-full" />
        <span className="absolute bg-card px-3 text-[11px] font-medium uppercase text-muted-foreground">
          Or continue via hardware / SSO
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => console.log("ffs")}
          className="flex h-auto items-center justify-center gap-2 rounded-full border-border bg-muted/40 px-4 py-3 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <Cpu className="h-4 w-4 text-primary" />
          <span>GitHub Operator ID</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => console.log("ffs")}
          className="flex h-auto items-center justify-center gap-2 rounded-full border-border bg-muted/40 px-4 py-3 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>Google Workspace</span>
        </Button>
      </div>
    </>
  );
};
