import React, { useState } from 'react';
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay';


const ExploreFood = () => {
  const [category, setCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  return (
    <>
        <div className="contaner">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="input-group mb-3">
            <select className='form-select mt-2' style={{'maxWidth': '150px'}} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All</option>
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
            <input type="text" className='form-control mt-2' placeholder='Search your favourite Dish...'
            onChange={(e) => setSearchText(e.target.value)} value={searchText} />
            <button className='btn btn-primary mt-2' type='submit'>
              <i className='bi bi-search'></i>
            </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    <FoodDisplay category={category} searchText={searchText} />
    </>
  )
}

export default ExploreFood;