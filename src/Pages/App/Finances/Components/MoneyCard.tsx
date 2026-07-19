import CountUp from "react-countup";
import { IconButton } from "@mui/material";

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
        <IconButton color={income ? "success" : "error"} size="medium">
          {income ? <p>+</p> : <p>-</p>}
        </IconButton>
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
