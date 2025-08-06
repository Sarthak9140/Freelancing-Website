import React, { useState } from "react";
import "./Add.scss";

const Add = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    serviceTitle: "",
    shortDesc: "",
    deliveryTime: "",
    revisions: "",
    features: [],
    price: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    console.log("Form Data Submitted:", formData);
    // Here you can send `formData` to backend using fetch or axios
  };

  return (
    <div className="add">
      <div className="container">
        <h1>Add New Gig</h1>
        <form onSubmit={handleSubmit} className="sections">
          <div className="info">
            <label>Title</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. I will do something I'm really good at"
              value={formData.title}
              onChange={handleChange}
            />

            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="">Choose one</option>
              <option value="design">Design</option>
              <option value="web">Web Development</option>
              <option value="animation">Animation</option>
              <option value="music">Music</option>
            </select>

            <label>Cover Image</label>
            <input type="file" />

            <label>Upload Images</label>
            <input type="file" multiple />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Brief description to introduce your service"
              rows="16"
              value={formData.description}
              onChange={handleChange}
            />
            <button type="submit">Create</button>
          </div>

          <div className="details">
            <label>Service Title</label>
            <input
              type="text"
              name="serviceTitle"
              placeholder="e.g. One-page web design"
              value={formData.serviceTitle}
              onChange={handleChange}
            />

            <label>Short Description</label>
            <textarea
              name="shortDesc"
              placeholder="Short description of your service"
              rows="10"
              value={formData.shortDesc}
              onChange={handleChange}
            />

            <label>Delivery Time (days)</label>
            <input
              type="number"
              name="deliveryTime"
              value={formData.deliveryTime}
              onChange={handleChange}
            />

            <label>Revision Number</label>
            <input
              type="number"
              name="revisions"
              value={formData.revisions}
              onChange={handleChange}
            />

            <label>Add Features</label>
            <input type="text" placeholder="e.g. page design" />
            <input type="text" placeholder="e.g. file uploading" />
            <input type="text" placeholder="e.g. setting up a domain" />
            <input type="text" placeholder="e.g. hosting" />

            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add;
