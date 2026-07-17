import React from "react";
import officeImage from "./Images/office.jpg";

function App() {
  const heading = <h1>Office Space Rental App</h1>;

  const office = {
    Name: "DBS",
    Rent: 50000,
    Address: "Chennai"
  };

  const officeList = [
    {
      Name: "DBS",
      Rent: 50000,
      Address: "Chennai"
    },
    {
      Name: "Regus",
      Rent: 65000,
      Address: "Bangalore"
    },
    {
      Name: "WeWork",
      Rent: 70000,
      Address: "Hyderabad"
    }
  ];

  return (
    <div>
      {heading}

      <img
        src={officeImage}
        alt="Office Space"
        width="300"
        height="200"
      />

      <h1>Name: {office.Name}</h1>
      <h3
        style={{
          color: office.Rent < 60000 ? "red" : "green"
        }}
      >
        Rent: Rs. {office.Rent}
      </h3>
      <h3>Address: {office.Address}</h3>

      <hr />

      <h1>Office Space Details</h1>

      {officeList.map((item, index) => (
        <div key={index}>
          <h2>Name: {item.Name}</h2>

          <h3
            style={{
              color: item.Rent < 60000 ? "red" : "green"
            }}
          >
            Rent: Rs. {item.Rent}
          </h3>

          <h3>Address: {item.Address}</h3>
        </div>
      ))}
    </div>
  );
}

export default App;