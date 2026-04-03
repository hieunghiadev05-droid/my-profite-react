import { useState } from "react";
import Form from "./components/Form";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";

function App() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  return (
    <div>
      <h1>Profit App</h1>
      <Summary transactions={transactions} />
      <Form addTransaction={addTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  );
}

export default App;