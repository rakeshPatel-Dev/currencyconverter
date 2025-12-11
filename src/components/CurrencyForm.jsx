import { ArrowRightLeft } from 'lucide-react'
import { useState } from 'react'
import useCurrencyInfo from '../hooks/useCurrencyInfo'
import useCurrencyOptions from '../hooks/useCurrencyOptions';
import Header from './Header';

const CurrencyForm = () => {

  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("npr");

  const currencyData = useCurrencyInfo(from);
  const currencyOptions = useCurrencyOptions();

  const swapCurrencies = () => {
    const oldFrom = from;
    const oldTo = to;
    const oldAmount = amount;
    const oldConverted = convertedAmount;

    setFrom(oldTo);
    setTo(oldFrom);
    setAmount(oldConverted);
    setConvertedAmount(oldAmount);
  };

  const convert = () => {
    if (!amount) return setConvertedAmount(0);

    if (!currencyData || !currencyData[from]) return;

    const rate = currencyData[from][to];
    const converted = amount * rate;
    setConvertedAmount(converted.toFixed(2));
  };



  return (
    <div className=' h-full w-full background'>
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            convert()
          }}
          className="w-full max-w-lg rounded-xl bg-white/50 dark:bg-black/50 backdrop-blur-sm border border-primary/50 shadow-lg">
          <Header />
          <main className="p-6">
            <div className="space-y-6">
              <div>
                <label
                  className="block text-sm font-medium  text-slate-700 dark:text-slate-300 pb-2"
                  htmlFor="amount"
                >
                  Amount
                </label>

                <input
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value)
                  }}
                  className="form-input border block w-full rounded-lg border-slate-300 dark:border-slate-700 bg-[#f6f8f7] dark:bg-neutral-900 py-3 pl-7 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-[#2b8cee] focus:ring-[#2b8cee] sm:text-sm"
                  id="amount"
                  placeholder={100}
                  type="number"

                />
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 pb-2"
                    htmlFor="from-currency"
                  >
                    From
                  </label>
                  <select
                    onChange={(e) => {
                      setFrom(e.target.value)
                      console.log(e.target.value);
                    }}
                    value={from}
                    className="form-select border block w-full rounded-lg border-slate-300 dark:border-slate-700 bg-[#f6f8f7] dark:bg-neutral-900 py-3 pl-4 pr-10 text-slate-900 dark:text-white focus:border-[#2b8cee] focus:ring-[#2b8cee] sm:text-sm"
                    id="from-currency"
                  >
                    {Object.entries(currencyOptions).map(([Code, Name]) => (
                      <option key={Code} value={Code} >{`${(Code).toUpperCase()} - ${Name}`}</option>
                    ))}
                  </select>
                </div>
                <div className="pt-7">
                  <span
                    onClick={swapCurrencies}

                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-[#f6f8f7] dark:bg-neutral-950 text-slate-500 dark:text-slate-400 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2b8cee] focus:ring-offset-2 dark:focus:ring-offset-slate-900">
                    <ArrowRightLeft />
                  </span>
                </div>
                <div className="flex-1">
                  <label
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 pb-2"
                    htmlFor="to-currency"
                  >
                    To
                  </label>
                  <select
                    onChange={(e) => {
                      setTo(e.target.value)
                      console.log(e.target.value);
                    }}
                    value={to}
                    className="form-select border block w-full rounded-lg border-slate-300 dark:border-slate-700 bg-[#f6f8f7] dark:bg-neutral-900 py-3 pl-4 pr-10 text-slate-900 dark:text-white focus:border-[#2b8cee] focus:ring-[#2b8cee] sm:text-sm"
                    id="to-currency"
                  >
                    {Object.entries(currencyOptions).map(([Code, Name]) => (
                      <option key={Code} value={Code} >{`${(Code).toUpperCase()} - ${Name}`}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type='submit'
                className="w-full rounded-lg bg-[#2b8cee] py-3 px-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#2b8cee]/90 focus:outline-none focus:ring-2 focus:ring-[#2b8cee] focus:ring-offset-2 dark:focus:ring-offset-slate-900">
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
              <div className="rounded-lg border bg-[#f6f8f7] dark:bg-neutral-900 p-6 text-center">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Converted Amount
                </p>
                <p className="mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {convertedAmount}
                </p>
                {/* <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  1 USD = 0.9254 EUR
                </p> */}
              </div>
            </div>
          </main>
        </form>
      </div>

    </div>
  )
}

export default CurrencyForm
