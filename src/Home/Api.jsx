import { useEffect, useState } from "react";

const Api = () => {

    const [display, setDisplay] = useState([]);

   async function fetchApi() {
        const response = await fetch('https://api.tvmaze.com/singlesearch/shows?q=girls');
        const data = await response.json();
        setDisplay(data);
        
    }

    useEffect(() => {
        fetchApi();
    },[]);
    
    console.log(display);
    
    return (
        <div>
      <div className="text-center font-medium text-3xl text-slate-800">
        <h1>Popular / Search Results</h1>
      </div>
      <div>
        <div></div>
      </div>
      
    </div>
  );
};
export default Api;
