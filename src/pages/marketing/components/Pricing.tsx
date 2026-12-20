import paymentSvg from "../../../assets/Svg/undraw_pay-online_806n.svg";
import CustomBtn from "./CustomBtn";
import { Card, CardContent } from "@/components/ui/card";

export default function PricingCard() {
  return (
    <Card className="mx-auto max-w-[360px] items-center rounded-3xl border-[#d9e4ff] bg-gradient-to-br from-[#f0f4ff] to-[#d9e4ff] p-8 shadow-lg transition hover:-translate-y-1.5 hover:shadow-2xl">
      <img
        src={paymentSvg}
        alt="Free pricing"
        className="mb-3 h-[200px] w-full rounded-xl object-cover"
      />
      <CardContent className="mb-3 w-full p-0 text-center">
        <h2 className="mb-1 font-heading text-5xl font-bold text-[#2a3eb1]">
          $0
          <span className="text-xl font-normal"> / month</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Totally free forever. No hidden fees.
        </p>
      </CardContent>
      <div className="w-full text-center">
        <CustomBtn linkpath="/onboarding" text="Try it now" endIcon="ArrowRight" />
      </div>
    </Card>
  );
}
