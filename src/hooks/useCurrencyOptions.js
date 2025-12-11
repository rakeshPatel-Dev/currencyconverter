import { useEffect, useState } from "react";

const useCurrencyOptions = () => {
  const [currencyOptions, setCurrencyOptions] = useState([]);

  useEffect(() => {
    const getCurrencies = async () => {
      try {
        const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json";
        const response = await fetch(url);
        const result = await response.json();
        setCurrencyOptions(result);
        console.log(result);
      } catch (error) {
        console.error(error.message);
      }
    };
    getCurrencies();
  }, []); // Empty dependency array — runs once

  return currencyOptions;
};

export default useCurrencyOptions;   