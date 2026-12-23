# Shopping Cart (React + Express)
Product data comes from https://dummyjson.com/products. React talks only to Express (images are proxied too).

## Run (Node 18+)
Terminal 1: `cd server && npm install && npm run dev` (http://localhost:4000)
Terminal 2: `cd client && npm install && npm run dev` (http://localhost:5173)

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | /products | All products |
| GET | /products/search?q=phone | Search |
| GET | /products/:id | One product |
| GET | /cart | Show cart |
| GET | /cart/summary | Totals |
| POST | /cart | Add item: `{ "productId": 1, "quantity": 1 }` |
| PUT | /cart/:id | Set quantity: `{ "quantity": 3 }` |
| DELETE | /cart/:id | Remove item |
| DELETE | /cart | Empty cart |

`:id` is the product id. The cart is held in memory, shared by all visitors, and resets on server restart.
"# CSE35_FSD_VANSH_GARG_2503201001285" 
