import { useEffect, useState } from "react";

const useCurrencyInfo = (currency) => {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchCurrency = async () => {
      try {
        const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;
        const response = await fetch(url);
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.log(err.message);
      }
    };

    if (currency) fetchCurrency();
  }, [currency]);

  return data;
};

export default useCurrencyInfo;   