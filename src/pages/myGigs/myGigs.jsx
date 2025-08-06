import React from "react";
import { Link } from "react-router-dom";
import "./myGigs.scss";

function MyGigs() {
  const currentUser = {
    id: 1,
    username: "Anna",
    isSeller: true,
  };

  return (
    <div className="myGigs">
      <div className="container">
        <div className="title">
          <h1>{currentUser.isSeller ? "Gigs" : "Orders"}</h1>
          {currentUser.isSeller && (
            <Link to="/add">
              <button>Add New Gig</button>
            </Link>
          )}
        </div>
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Sales</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                title: "Stunning concept art",
                price: 59.99,
                sales: 13,
              },
              {
                title: "Ai generated concept art",
                price: 120.99,
                sales: 41,
              },
              {
                title: "High quality digital character",
                price: 79.99,
                sales: 55,
              },
              {
                title: "Illustration hyper realistic painting",
                price: 119.99,
                sales: 29,
              },
              {
                title: "Original ai generated digital art",
                price: 59.99,
                sales: 34,
              },
              {
                title: "Text based ai generated art",
                price: 110.99,
                sales: 16,
              },
            ].map((gig, index) => (
              <tr key={index}>
                <td>
                  <img
                    className="image"
                    src="https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt=""
                  />
                </td>
                <td>{gig.title}</td>
                <td>
                  {Math.floor(gig.price)}.<sup>{(gig.price % 1).toFixed(2).split(".")[1]}</sup>
                </td>
                <td>{gig.sales}</td>
                <td>
                  <img className="delete" src="./img/delete.png" alt="Delete" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyGigs;
