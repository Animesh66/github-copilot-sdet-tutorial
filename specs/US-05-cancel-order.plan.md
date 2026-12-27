# Test plan: US-05 Cancel an order

## What I saw

- My Account is on `/my-account`. The tab with the orders is a button with the text "📦 Orders (1)".
- Every order is a card with the heading "Order #" and its number, the status, the products and the total.
- A new order has a button "✕ Cancel Order".
- The button opens a browser dialog: "Are you sure you want to cancel this order?"
- After OK, a message appears: "Order cancelled successfully". The status changes to "cancelled", and the button is gone.
- After Cancel, nothing changes.

## Scenarios

| No. | Title | Type | Steps | Expected result | Criterion |
|---|---|---|---|---|---|
| 1 | a customer cancels a new order | happy | Open the orders, click "Cancel Order", accept the dialog | Message, status "cancelled", no button | 1, 2, 3, 5 |
| 2 | the order stays when the customer says no | negative | Open the orders, click "Cancel Order", dismiss the dialog | Status "new", the button is still there | 2, 4 |

## Open questions

- The story does not say what happens with an order that is already shipped. The shop shows no button for it.
