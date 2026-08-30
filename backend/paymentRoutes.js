const express = require("express");
const Stripe = require("stripe");

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount, items } = req.body;

    // ✅ If individual items are passed, show each pizza as a line item
    // Otherwise fall back to single total amount
    const lineItems = items && items.length > 0
      ? items.map((item) => ({
          price_data: {
            currency: "inr",
            product_data: {
              name: item.name,
            },
            unit_amount: Math.round(item.price * 100), // ₹ → paise
          },
          quantity: item.quantity,
        }))
      : [
          {
            price_data: {
              currency: "inr",
              product_data: { name: "Pizza Order" },
              unit_amount: Math.round(amount * 100),
            },
            quantity: 1,
          },
        ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: lineItems,
      // ✅ Success and cancel URLs
      success_url: "http://localhost:5173/dashboard?payment=success",
      cancel_url:  "http://localhost:5173/dashboard?payment=cancelled",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;