import { useEffect, useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Cell } from "recharts";
import { supabase } from "../../supabase";
import { useAuth } from "../AuthContext";
export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);
  const [date, setDate] = useState("");
  const [type, setType] = useState("");

  const { user, loading } = useAuth();
  const handleSubmit = async (e) => {
    e.preventDefault();

    await supabase
      .from("transactions")
      .insert({ user_id: user.id, description, amount, date, type });

    setDescription("");
    setAmount("");
    setDate("");
    setType("");

    fetchTransactions();
  };

  const chartData = [
    {
      name: "Income",
      value: transactions
        .filter((t) => t.type === "Income")
        .reduce((acc, item) => {
          return acc + Number(item.amount);
        }, 0),
    },

    {
      name: "Expense",
      value: transactions
        .filter((t) => t.type === "Expense")
        .reduce((acc, item) => {
          return acc + Number(item.amount);
        }, 0),
    },
  ];

  const fetchTransactions = async () => {
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false });

    if (data) setTransactions(data);
    console.log(error);
  };
  useEffect(() => {
    fetchTransactions();
  }, [user.id]);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, item) => {
      return acc + Number(item.amount);
    }, 0);

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, item) => {
      return acc + Number(item.amount);
    }, 0);
  if (loading) {
    return (
      <div role="status">
        <svg
          aria-hidden="true"
          class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
        <span class="sr-only">Loading...</span>
      </div>
    );
  }
  return (
    <section className="sm:p-12 p-8 flex flex-col justify-center items-center">
      <h1 className="text-3xl tracking-wide">Personal Finance Tracker</h1>
      <div className="flex gap-8 py-8">
        <div>
          <p>Income</p>
          <h3 className="font-medium text-2xl">{income}</h3>
        </div>
        <div>
          <p>Expense</p>
          <h3 className="font-medium text-2xl">{expense}</h3>
        </div>
        <div>
          <p>Balance</p>
          <h3 className="font-medium text-2xl">{income - expense}</h3>
        </div>
      </div>
      <form
        onSubmit={handleSubmit}
        className="border-2 sm:p-8 p-4 w-full sm:w-[45%] mb-8 space-y-4 rounded"
      >
        <h1 className="text-2xl font-medium text-center">Add Transaction</h1>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="desc" className="opacity-80">
            Description
          </label>
          <input
            type="text"
            id="desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border-2 p-1 rounded"
            required
          />
        </div>
        <div className="flex flex-wrap sm:flex-nowrap gap-1.5">
          <div className="flex flex-col w-full sm:w-[30%]">
            <label htmlFor="amount" className="opacity-80">
              Amount
            </label>
            <input
              type="text"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="border-2 p-1 rounded "
              required
            />
          </div>
          <div className="flex flex-col w-full sm:w-[70%]">
            <label htmlFor="type" className="opacity-80">
              Type
            </label>
            <select
              name="transaction-type"
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-transparent p-1 rounded border-2"
            >
              <option value="" className="text-sm opacity-60" disabled hidden>
                Select transaction type
              </option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="date" className="opacity-80">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border-2 p-1 rounded"
            required
          />
        </div>{" "}
        <button className="text-center w-full bg-blue-600 px-6 py-2 text-white rounded">
          Add Transaction
        </button>
      </form>
      <div>
        <div className="flex justify-center">
          <div className="px-3 py-1 mr-2 bg-red-600"></div>
          <p className="mr-12">Expenses</p>
          <div className="px-3 py-1 mr-2 bg-green-600"></div>
          <p>Income</p>
        </div>
        <div className="sm:grid sm:grid-cols-2 flex flex-col justify-center items-center gap-8 mt-[5rem]">
          {/* Table */}
          <table className="border-2 sm:w-full w-[80%] rounded-2xl border-collapse">
            <thead>
              <tr className="bg-gray-100 [&>th]:font-normal sm:[&>th]:px-8 [&>th]:py-2 [&>th]:border-2">
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <tr
                  key={transaction.id}
                  className={`border [&>td]:text-center [&>td]:border-2 [&>td]:py-1 px-2 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-100"
                  }`}
                >
                  <td>{transaction.date}</td>
                  <td>{transaction.description}</td>
                  <td
                    className={`${
                      transaction.type === "Income"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pie Chart */}
          <div className="flex justify-center items-center">
            <ResponsiveContainer width={380} height={280}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {/* Slice colors */}
                  <Cell fill="#16A34A" /> {/* Income - green */}
                  <Cell fill="#ef4444" /> {/* Expense - red */}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
