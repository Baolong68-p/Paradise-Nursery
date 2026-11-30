import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
    const cartItems = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotalAmount = () => {
        return cartItems.reduce(
            (total, item) => total + item.cost * item.quantity,
            0
        );
    };

    const calculateTotalQuantity = () => {
        return cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        );
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({
            name: item.name,
            quantity: item.quantity + 1
        }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    const handleCheckout = () => {
        alert("Coming Soon!");
    };

    return (
        <div style={{
            padding: "30px",
            maxWidth: "1000px",
            margin: "auto"
        }}>
            <h1 style={{ textAlign: "center" }}>
                Shopping Cart
            </h1>

            <h2 style={{
                textAlign: "center",
                margin: "20px"
            }}>
                Total Cart Amount:
                ${calculateTotalAmount().toFixed(2)}
            </h2>

            <p style={{ textAlign: "center" }}>
                Total Items: {calculateTotalQuantity()}
            </p>

            {cartItems.length === 0 && (
                <p style={{
                    textAlign: "center",
                    padding: "30px"
                }}>
                    Your cart is empty.
                </p>
            )}

            {cartItems.map(item => (
                <div
                    key={item.name}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "30px",
                        padding: "20px",
                        margin: "20px 0",
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        flexWrap: "wrap"
                    }}
                >
                    <img
                        src={item.image}
                        alt={item.name}
                        style={{
                            width: "150px",
                            height: "150px",
                            objectFit: "cover",
                            borderRadius: "8px"
                        }}
                    />

                    <div style={{ flex: 1 }}>
                        <h2>{item.name}</h2>

                        <p>
                            Unit Price: ${item.cost.toFixed(2)}
                        </p>

                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                            margin: "15px 0"
                        }}>
                            <button
                                onClick={() =>
                                    handleDecrement(item)
                                }
                                style={{
                                    padding: "8px 15px",
                                    cursor: "pointer"
                                }}
                            >
                                -
                            </button>

                            <span>{item.quantity}</span>

                            <button
                                onClick={() =>
                                    handleIncrement(item)
                                }
                                style={{
                                    padding: "8px 15px",
                                    cursor: "pointer"
                                }}
                            >
                                +
                            </button>
                        </div>

                        <p>
                            Total:
                            ${(item.cost * item.quantity).toFixed(2)}
                        </p>

                        <button
                            onClick={() => handleRemove(item)}
                            style={{
                                backgroundColor: "#e53935",
                                color: "white",
                                border: "none",
                                padding: "10px 20px",
                                borderRadius: "5px",
                                marginTop: "15px",
                                cursor: "pointer"
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                marginTop: "30px"
            }}>
                <button
                    onClick={onContinueShopping}
                    style={{
                        backgroundColor: "#4CAF50",
                        color: "white",
                        padding: "15px 25px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Continue Shopping
                </button>

                <button
                    onClick={handleCheckout}
                    style={{
                        backgroundColor: "#4CAF50",
                        color: "white",
                        padding: "15px 25px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    Checkout
                </button>
            </div>
        </div>
    );
}

export default CartItem;
