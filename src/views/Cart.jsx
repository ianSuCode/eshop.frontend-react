import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks'

const Cart = () => {
  const [checkedIds, setCheckedIds] = useState([])
  const { cartItems, updateCount, clearAll, checkout } = useCart()

  // Only keep ticks for items that are still in the cart
  const checkedProductIds = checkedIds.filter(id => cartItems.some(it => it.product.id === id))
  const totalCost = cartItems
    .filter(it => checkedProductIds.includes(it.product.id))
    .reduce((total, current) => total + current.product.price * current.count, 0)

  const handleCheckProductId = productId => {
    const index = checkedProductIds.findIndex(it => it === productId)
    const newCheckedProductIds = index > -1
      ? checkedProductIds.filter(it => it !== productId)
      : [...checkedProductIds, productId]
    setCheckedIds(newCheckedProductIds)
  }

  const handleClearAll = () => {
    clearAll()
    setCheckedIds([])
  }

  const handleCheckout = async () => {
    if (checkedProductIds.length > 0) {
      await checkout(checkedProductIds)
      setCheckedIds([])
    }
  }

  return (
    <>
      <h1>Cart</h1>
      <div>
        <a onClick={handleClearAll}>Clear All</a>
        <span> | </span>
        <a onClick={handleCheckout}>Check out ({checkedProductIds.length})</a>
      </div>
      <div className="carts">
        <div>
          <div></div>
          <span>Name</span>
          <span>Price</span>
          <span>Count</span>
        </div>
        {cartItems && cartItems.map(item => (
          <div key={item.product.id}>
            <div>
              <input type="checkbox" value={item.product.id} checked={checkedProductIds.includes(item.product.id)} onChange={(event) => handleCheckProductId(event.target.value)} />
            </div>
            <div><Link to={`/product/${item.product.id}`}>{item.product.name}</Link></div>
            <div>{item.product.price}</div>
            <div><input type="number" value={item.count} min="0" onChange={(event) => updateCount(item.product.id, +event.target.value)} /></div>
          </div>
        ))}
        <div>
          <span>Total Cost: {totalCost}</span>
        </div>
      </div>
    </>
  )
}

export default Cart