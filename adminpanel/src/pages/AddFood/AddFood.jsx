import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { addFood } from "../../Services/FoodService";
import { ToastContainer, toast } from "react-toastify";

const AddFood = () => {

  const [image, setImage] = useState(null);

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "cake",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
  
    if (!image) {
      toast.error("Please select an Image.");
      return;
    }
  
    try {
      // Sirf raw data bhejein, FormData service file handle karegi
      const foodData = {
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
      };
  
      await addFood(foodData, image);
  
      toast.success("Food added Successfully.");
      
      // Reset form
      setData({ name: "", description: "", price: "", category: "cake" });
      setImage(null);
  
    } catch (error) {
      toast.error("Error adding Food. Check console.");
      console.log(error);
    }
  };

  return (
    <div className="mx-2 mt-2">
      <ToastContainer /> {/* ✅ ensure toast works */}

      <div className="row">
        <div className="card col-md-4">
          <div className="card-body">
            <h2 className="mb-4">Add Food</h2>

            <form onSubmit={onSubmitHandler}>

              {/* IMAGE */}
              <div className="mb-3">
                <label htmlFor="image" className="form-label">
                  <img
                    src={image ? URL.createObjectURL(image) : assets.upload}
                    alt=""
                    width={90}
                  />
                </label>

                <input
                  type="file"
                  id="image"
                  hidden
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* NAME */}
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Food Name"
                  className="form-control"
                  name="name"
                  required
                  onChange={onChangeHandler}
                  value={data.name}
                />
              </div>

              {/* DESCRIPTION */}
              <div className="mb-3">
                <textarea
                  className="form-control"
                  placeholder="Description"
                  rows="5"
                  name="description"
                  required
                  onChange={onChangeHandler}
                  value={data.description}
                ></textarea>
              </div>

              {/* CATEGORY */}
              <div className="mb-3">
                <select
                  name="category"
                  className="form-control"
                  onChange={onChangeHandler}
                  value={data.category}
                >
                  <option value="Cake">Cake</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Noodles">Noodles</option>
                  <option value="Rolls">Rolls</option>
                  <option value="Salad">Salad</option>
                  <option value="Sandwich">Sandwich</option>
                  <option value="Ice-cream">Ice-cream</option>
                  <option value="SpecialDish">SpecialDish</option>
                </select>
              </div>

              {/* PRICE */}
              <div className="mb-3">
                <input
                  type="number"
                  placeholder="Price"
                  name="price"
                  className="form-control"
                  required
                  onChange={onChangeHandler}
                  value={data.price}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Save
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;