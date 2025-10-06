import React from "react";

interface Props {
  currency: string;
  rate: number;
}

const CurrencyCard: React.FC<Props> = ({ currency, rate }) => (
  <li>
    {currency}: {rate}
  </li>
);

export default CurrencyCard;
