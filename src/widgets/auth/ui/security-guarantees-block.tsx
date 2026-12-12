import { SECURITY_GUARANTEES } from "@/shared";

export const SecurityGuaranteesBlock = () => {
  return (
    <div className="mt-10 space-y-3 border-t border-border pt-6">
      {SECURITY_GUARANTEES.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.code}
            className="flex items-start gap-3 rounded-2xl border border-border bg-muted/40 p-4 text-xs"
          >
            <IconComponent className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground">{item.label}</span>
                <span className="text-[10px] font-semibold text-primary">
                  {item.code}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {item.detail}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
