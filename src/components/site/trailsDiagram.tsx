import { CheckIcon } from "@radix-ui/react-icons";
import type { ReactNode } from "react";
import { cn } from "~/lib/utils";

/** One recorded step on the left, joined to the control it becomes on the right. */
function Step({
  row,
  name,
  children,
}: {
  row: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <>
      <p
        className={cn(
          "col-start-1 flex items-center gap-3 self-center font-semibold leading-tight",
          row,
        )}
      >
        <span className="z-10 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-foreground bg-primary" />
        {name}
        <span className="min-w-4 flex-1 border-t-2 border-dashed border-foreground/40" />
      </p>
      <p className={cn("col-start-2 self-center px-4 md:px-6", row)}>
        {children}
      </p>
    </>
  );
}

/** What Trails does: every step someone recorded becomes one control in an app that other people can use. */
export function TrailsDiagram() {
  return (
    <figure>
      <div className="rounded-lg bg-card px-4 py-6 sm:p-8 lg:px-12 lg:py-10">
        <p className="sr-only">
          Diagram: three recorded steps, approve USDC, deposit 250 USDC and
          stake the vault shares, each become a control in a generated app
          called Deposit and stake.
        </p>
        <div
          aria-hidden
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-y-5 text-[0.875rem] sm:text-base md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-y-8"
        >
          <p className="col-start-1 row-start-1 text-muted-foreground">
            Someone does it once
          </p>
          <p className="col-start-2 row-start-1 text-muted-foreground">
            Everyone gets an app
          </p>

          <div className="col-start-2 row-span-5 row-start-2 rounded-lg border-2 border-foreground bg-background" />
          <div className="col-start-1 row-span-3 row-start-3 my-5 ml-[6px] w-0.5 bg-foreground" />

          <p className="heading col-start-2 row-start-2 px-4 pt-4 text-[0.9375rem] sm:text-xl md:px-6 md:pt-6">
            Deposit and stake
          </p>
          <Step row="row-start-3" name="Approve USDC">
            <span className="flex items-center gap-2 py-2 font-medium">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-sm bg-foreground text-background">
                <CheckIcon />
              </span>
              Approved
            </span>
          </Step>
          <Step row="row-start-4" name="Deposit 250 USDC">
            <span className="block rounded border border-input bg-card px-3 py-2">
              250 USDC
            </span>
          </Step>
          <Step row="row-start-5" name="Stake the vault shares">
            <span className="block rounded-lg bg-primary px-3 py-2.5 text-center font-semibold">
              Stake
            </span>
          </Step>
          <div className="col-start-2 row-start-6 h-0 md:-mt-2" />
        </div>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted-foreground">
        How a trail becomes an app. A drawing, not a screenshot.
      </figcaption>
    </figure>
  );
}
