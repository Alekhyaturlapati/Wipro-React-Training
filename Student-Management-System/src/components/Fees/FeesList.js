import React from "react";

function FeesList() {
  const fees = [
    { type: "College Fee", amount: "₹40,000" },
    { type: "Semester Fee", amount: "₹15,000" },
    { type: "Lab Fee", amount: "₹5,000" }
  ];

  return (
    <table border="1" style={{ margin: "10px", width: "100%" }}>
      <thead>
        <tr>
          <th>Fee Type</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {fees.map((f, i) => (
          <tr key={i}>
            <td>{f.type}</td>
            <td>{f.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default FeesList;
