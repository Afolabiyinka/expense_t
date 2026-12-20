import CountUp from "react-countup";

interface MoneyCardProps {
  amount: number;
  income: boolean;
}

const MoneyCard = ({ amount, income }: MoneyCardProps) => {
  return (
    <div className="">
      {/* <p className="text-sm ml-2 mb-2 text-muted-foreground">
        {income ? "Income" : "Spent"}
      </p> */}
      <div
        className={`border rounded-full min-w-[12rem] p-1 flex ${income ? "bg-green-900/90 text-white" : "bg-destructive/80 text-white"}`}
      >
        <span
          aria-hidden="true"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-xl"
        >
          {income ? "+" : "−"}
        </span>
        <span className="flex items-center justify-center gap-1 text-lg">
          <span className="">₦</span>
          <CountUp
            end={amount}
            duration={0.32}
            separator=","
            className="text-md font-bold"
          />
        </span>
      </div>
    </div>
  );
};

export default MoneyCard;
