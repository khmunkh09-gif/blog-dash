'use client'

import { useEffect, useState } from "react";

export default function Home() {

  const [count, setCount] = useState(1);

  function addCounter() {
    setCount(count + 1)
  }

  useEffect(() => {
    fetch("https://dev.to/api/articles?username=sarvar_04&per_page=3")
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
      });

  }, []);


  return <div className="m-16 text-center">
    Admin dashboard
    <button className="btn" onClick={addCounter}>
      Add
    </button>
    <div>{count}</div>
  </div>
}
