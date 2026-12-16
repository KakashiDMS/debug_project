import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/comments");
      .then((response) => setComments(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id}>{comment.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
