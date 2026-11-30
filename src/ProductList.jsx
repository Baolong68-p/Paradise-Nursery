import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=400",
                description: "Improves indoor air quality.",
                cost: 15
            },
            {
                name: "Spider Plant",
                image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400",
                description: "Removes harmful air pollutants.",
                cost: 12
            }
        ]
    },
    {
        category: "Aromatic Plants",
        plants: [
            {
                name: "Lavender",
                image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400",
                description: "Provides a relaxing fragrance.",
                cost: 20
            },
            {
                name: "Rosemary",
                image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400",
                description: "A fragrant culinary herb.",
                cost: 18
            }
        ]
    },
    {
        category: "Medicinal Plants",
        plants: [
            {
                name: "Aloe Vera",
                image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400",
                description: "A popular medicinal succulent.",
                cost: 25
            },
            {
                name: "Mint",
                image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400",
                description: "A refreshing aromatic herb.",
                cost: 10
            }
        ]
    }
];

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);

    const [showCart, setShowCart] = useState(false);

    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    return (
        <div>
            <nav style={{
                backgroundColor: "#4CAF50",
                color: "white",
                padding: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <h1>Paradise Nursery</h1>

                <button onClick={() => setShowCart(false)}>
                    Plants
                </button>

                <button onClick={() => setShowCart(true)}>
                    🛒 Cart ({totalQuantity})
                </button>
            </nav>

            {showCart ? (
                <CartItem
                    onContinueShopping={() => setShowCart(false)}
                />
            ) : (
                <div style={{ padding: "30px" }}>
                    {plantsArray.map(group => (
                        <section key={group.category}>
                            <h2 style={{
                                textAlign: "center",
                                margin: "30px"
                            }}>
                                {group.category}
                            </h2>

                            <div style={{
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: "25px"
                            }}>
                                {group.plants.map(plant => {
                                    const added = cartItems.some(
                                        item => item.name === plant.name
                                    );

                                    return (
                                        <div
                                            key={plant.name}
                                            style={{
                                                border: "1px solid #ddd",
                                                borderRadius: "10px",
                                                padding: "20px",
                                                width: "250px",
                                                textAlign: "center"
                                            }}
                                        >
                                            <img
                                                src={plant.image}
                                                alt={plant.name}
                                                style={{
                                                    width: "100%",
                                                    height: "180px",
                                                    objectFit: "cover"
                                                }}
                                            />

                                            <h3>{plant.name}</h3>

                                            <p>{plant.description}</p>

                                            <p>${plant.cost.toFixed(2)}</p>

                                            <button
                                                disabled={added}
                                                onClick={() =>
                                                    handleAddToCart(plant)
                                                }
                                                style={{
                                                    backgroundColor: added
                                                        ? "#999"
                                                        : "#4CAF50",
                                                    color: "white",
                                                    border: "none",
                                                    padding: "10px 20px",
                                                    marginTop: "15px",
                                                    borderRadius: "5px",
                                                    cursor: added
                                                        ? "default"
                                                        : "pointer"
                                                }}
                                            >
                                                {added
                                                    ? "Added to Cart"
                                                    : "Add to Cart"}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductList;
