import { config } from "dotenv";
import { ApiError, CheckoutPaymentIntent, Client, CustomError, Environment, LogLevel, OrderRequest, OrdersController } from '@paypal/paypal-server-sdk';

// Load .env
config();

const CLIENT_ID = process.env.CLIENT_ID || "asdf";
const CLIENT_SECRET = process.env.CLIENT_SECRET || "fdsa";

// Create PayPal Client
const client = new Client({
    clientCredentialsAuthCredentials: {
        oAuthClientId: CLIENT_ID,
        oAuthClientSecret: CLIENT_SECRET
    },
    timeout: 0,
    // Sandbox mode!
    environment: Environment.Sandbox,
    logging: {
        logLevel: LogLevel.Info,
        logRequest: {
            logBody: true
        },
        logResponse: {
            logHeaders: true
        }
    },
});

// Create order object
const order:{body:OrderRequest, prefer: string} = {
    body: {
        intent: CheckoutPaymentIntent.Capture,
        purchaseUnits: [
            {
                amount: {
                    currencyCode: 'EUR',
                    value: '1.99',
                },
            }
        ],
    },
    prefer: 'return=minimal'
}

// Create OrderController
const ordersController = new OrdersController(client);

try {
    // Create Order
    const response = await ordersController.createOrder(order);
    // Extracting fully parsed response body.
    console.log(response.result);
    // Extracting response status code.
    console.log(response.statusCode);
    // Extracting response headers.
    console.log(response.headers);
    // Extracting response body of type `string | Stream`
    console.log(response.body);
} catch (error) {
    if (error instanceof ApiError) {
        // Extracting response error status code.
        console.log(error.statusCode);
        // Extracting response error headers.
        console.log(error.headers);
        // Extracting response error body of type `string | Stream`.
        console.log(error.body);
        if (error instanceof CustomError) {
            console.log(error.result);
        }
    }
}
