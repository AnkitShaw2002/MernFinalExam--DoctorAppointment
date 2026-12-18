import { memo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import type { BenefitCardProps } from "@/features/typescript/interface/component.interface";

function BenefitCard({ icon: Icon, title, body, index }: BenefitCardProps) {
  return (
    <Card className="rounded-2xl border-border/70 bg-background">
      <CardContent className="p-6">
        <span
          className={`mb-5 inline-flex size-11 items-center justify-center rounded-xl ${index === 1 ? "bg-sky-500/10 text-sky-600" : "bg-primary/10 text-primary"}`}
        >
          <Icon className="size-5" />
        </span>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

export default memo(BenefitCard);
