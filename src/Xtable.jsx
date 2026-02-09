import React, { useState } from "react";

export default function Xtable(){
   
  const [tableData, setTableData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" }]);

    const SortDates =()=>{
        const sorted = [...tableData].sort((a,b)=>{
            const dateDiff = new Date(b.date) - new Date(a.date);

            if(dateDiff===0){
                return b.views - a.views
            }
            return dateDiff;
        })
        setTableData(sorted);
    }

    const SortView =()=>{
        const sortedView = [...tableData].sort((a,b)=>{
          return b.views - a.views;
        })
        setTableData(sortedView);
    }
   

    return(
        <div>
          <h1>"Date and Views Table"</h1>
          <button onClick={SortDates}>Sort by Date</button>
          <button onClick={SortView}>Sort by Views</button>
          <table>
            <thead>
                <tr>
                <th>Dates</th>
                <th>Views</th>
                <th>Articles</th>
            </tr>
            </thead>
            <tbody>
                {tableData.map((data)=>(
                    <tr>
                        <td>{data.date}</td>
                        <td>{data.views}</td>
                        <td>{data.article}</td>
                    </tr>
                ))}
            </tbody>
          </table>
        </div>
    )
}