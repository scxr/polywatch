import { ConnectionStatus, RealTimeDataClient } from "@polymarket/real-time-data-client"
import { Message } from "@polymarket/real-time-data-client"
import { PayloadData } from "./interfaces";
import { sendAlert } from "./sendWh";
// let payloadStruct =  new 
let trackedTxs = new Set()
const onMessage = (client: RealTimeDataClient, message: Message): void => {
    let topic = message.topic
    let type = message.type
    let payload: PayloadData = message.payload as PayloadData
    if (trackedTxs.has(payload.transactionHash)) {
        return
    } else {
        trackedTxs.add(payload.transactionHash)
    }
    let totalSpent = payload.size * payload.price
    if (totalSpent > 1000 && payload.side == "BUY" && payload.price < 0.9) {
        console.log(`${payload.pseudonym} spent $${totalSpent.toFixed(2)} on ${payload.title} choice: ${payload.outcome}`)
        sendAlert(
            payload.title,
            totalSpent,
            payload.size,
            payload.price,
            payload.outcome,
            payload.side,
            payload.pseudonym,
            payload.eventSlug,
            payload.proxyWallet,
            payload.transactionHash,
            payload.name
        )
    }
    // console.log(message.topic, message.type, message.payload);
};

const onConnect = (client: RealTimeDataClient): void => {
    // Subscribe to a topic
    client.subscribe({
        subscriptions: [
            {
                topic: "activity",
                type: "trades", // "*"" can be used to connect to all the types of the topic
            },
        ],
    });
};

const onStatusChange = (status: ConnectionStatus): void => {
    console.log("Status changed to: ", status)
}
new RealTimeDataClient({ onMessage, onConnect, onStatusChange }).connect()