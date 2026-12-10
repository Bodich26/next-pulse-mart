import { CORE_PROTOCOLS } from "@/shared";

export const CoreProtocols = () => {
  return (
    <section aria-labelledby="protocols-heading" className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2
          id="protocols-heading"
          className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          Core Operating Protocols
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CORE_PROTOCOLS.map((protocol) => {
          const IconComponent = protocol.icon;
          return (
            <article
              key={protocol.code}
              className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary">
                    {protocol.code}
                  </span>
                  <IconComponent className="h-5 w-5 text-muted-foreground" />
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">
                  {protocol.title}
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {protocol.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
