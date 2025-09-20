import React, { useState } from 'react';

export default function SweetCard({ sweet, onPurchase, onDelete, onRestock, isAdmin, onEdit }) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [qty, setQty] = useState(1);

  const handleConfirm = () => {
    onPurchase(sweet, qty);
    setIsPurchasing(false);
    setQty(1);
  };

  return (
    <div
      className="sweet-card"
      style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, background: 'white' }}
    >
      <h3>{sweet.name}</h3>
      <p>{sweet.category} — ₹{sweet.price}</p>
      <p>Stock: {sweet.quantity}</p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginTop: '8px',
          alignItems: 'center',
        }}
      >
        {!isAdmin && (
          !isPurchasing ? (
            <button
              onClick={() => setIsPurchasing(true)}
              disabled={sweet.quantity <= 0}
              className="purchase"
            >
              Purchase
            </button>
          ) : (
            <>
              {/* - button */}
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{
                  background: '#9ca3af',
                  color: 'white',
                  border: 'none',
                  padding: '6px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                -
              </button>

              {/* Qty display */}
              <span style={{ minWidth: 40, textAlign: 'center' }}>
                {qty}
              </span>

              {/* + button */}
              <button
                onClick={() => setQty((q) => Math.min(sweet.quantity, q + 1))}
                style={{
                  background: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '6px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                +
              </button>

              {/* Show total cost */}
              <span style={{ marginLeft: 12, fontWeight: '500' }}>
                Total: ₹{qty * sweet.price}
              </span>

              {/* Confirm button */}
              <button
                onClick={handleConfirm}
                style={{
                  background: '#3b82f6',
                  color: 'white',
                  padding: '6px 12px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  marginLeft: 'auto',
                }}
              >
                Confirm
              </button>

              {/* Cancel purchase */}
              <button
                onClick={() => {
                  setIsPurchasing(false);
                  setQty(1);
                }}
                style={{
                  background: '#9ca3af',
                  color: 'white',
                  padding: '6px 12px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </>
          )
        )}

        {isAdmin && (
          <>
            <button onClick={() => onRestock(sweet._id)} className="restock">
              Restock +10
            </button>
            <button onClick={() => onEdit(sweet)} className="edit">
              Edit
            </button>
            <button onClick={() => onDelete(sweet._id)} className="delete">
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
