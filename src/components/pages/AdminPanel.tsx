import { useContext, useEffect, useMemo, useState } from "react"
import { productsArr } from "../../data"
import CatalogList from "../Catalog/CatalogList"
import { MyContext } from "../../App"
import { fetchProduct } from "../../reducer/fetchs"
import AdminList from "../AdminPanel/AdminList"

function AdminPanel() {
  const { state, dispatch } = useContext(MyContext)
  const { products, sorting, searchValue } = state

  useEffect(() => {
    fetchProduct(dispatch)
  }, [])

  
const filteredAndSorted = useMemo(() => {
  let filtered =
    searchValue === ""
      ? products
      : products.filter(item =>
          item.product_name.startsWith(searchValue)
        )

 return [...filtered].sort((a, b) =>
  sorting === "cheap"
    ? Number(a.product_price) - Number(b.product_price)
    : Number(b.product_price) - Number(a.product_price)
)
}, [products, searchValue, sorting])

  return (
    <main className="catalog">
      <h2>ADMIN PANEL</h2>
     <div className="inputs">
      <input className="search" onChange={(ev) => dispatch({ type: "GET_SEARCH_VALUE", payload: ev.target.value })
      } type="text" placeholder="SEARCH" name="search" />
      <select onChange={(ev) => dispatch({ type: "GET_SORTING_VALUE", payload: ev.target.value })} name="sorting">
        <option value="cheap">cheap</option>
        <option value="expensive">expensive</option>
      </select>
      </div>
      <AdminList products={filteredAndSorted} />
    </main>
  )
}

export default AdminPanel
