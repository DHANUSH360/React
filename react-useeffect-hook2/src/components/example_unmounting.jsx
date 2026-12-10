import { useEffect, useState } from "react";
import axios from "axios";

export function Example_unmounting() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // 1. Create an AbortController to cancel the request if the component unmounts
    const apiController = new AbortController();

    async function fetchQuotes() {
      try {
        const res = await axios.get("https://dummyjson.com/quotes", {
          signal: apiController.signal, // Attach the abort signal
        });

        // 2. Save the quotes to state so React renders them on screen
        setData(res.data.quotes);
      } catch (err) {
        // 3. Ignore CanceledError (caused by Strict Mode or fast unmounting)
        if (axios.isCancel(err)) {
          console.log("Request canceled cleanly");
        } else {
          console.error("Actual fetch error:", err);
        }
      }
    }

    fetchQuotes();

    // 4. Cleanup function: runs when the component unmounts (or during Strict Mode's dev check)
    return () => {
      apiController.abort(); // Cancel any pending HTTP request
      // Note: No need to call setData([]) here; React destroys the state on unmount automatically
      console.log("clean up");
    };
  }, []);

  return (
    <div>
      <h1>Unmounting example</h1>
      {data.map((item) => (
        <div key={item.id}>
          <p><strong>Quote:</strong> {item.quote}</p>
          <p><strong>Author:</strong> {item.author}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
