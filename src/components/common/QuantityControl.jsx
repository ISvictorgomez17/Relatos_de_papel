import { useState } from 'react'
export default function QuantityControl({ maxnumber }) {
    const [quantity, setQuantity] = useState(1)
    return (
        <div className="quantity-control">
            <span>Cantidad</span>
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span className="quantity-value">{quantity}</span>
            <button onClick={() => setQuantity(q => Math.min(maxnumber, q + 1))}>+</button>
          </div>
    )
} 