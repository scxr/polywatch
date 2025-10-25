import { EmbedBuilder } from "discord.js";

const { WebhookClient, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const webhookClient = new WebhookClient({ id: '1431291068581806222', token: 'NgGVy3j6ans8jqXgaCJHwvvaw68NYbvSVo1fLjc81pbVZFxfPN62DnnFlqTSr9mf7fCX' });
const biggerWhClient = new WebhookClient({id: "1431298550674751771", token: "DE3ceqZZoiZg6otOxuLUqR3ov9VfSqhMCdDrGF9P5XJoXBhNLDBGLzxn_7NRHLIt7FIf"})
const whaleWhClient = new WebhookClient({id: "1431569254003773561", token: "sYc2TGYe7VC0qdqbZIf-mbFjkplXdxjLx23hIPhX5BSc1EVjrGkl8urMQvPKe7ij6-am"})
export async function sendAlert(title: string, spent: number, shares: number, avg: number, choice: string, side: string, user: string, slug: string, addr: string, txn: string, name: string) {
    const button1 = new ButtonBuilder()
        .setCustomId('button1')
        .setLabel('Buy Yes')
        .setStyle(ButtonStyle.Success)
        .setDisabled(true);

    const button2 = new ButtonBuilder()
        .setCustomId('button2')
        .setLabel('Buy No')
        .setStyle(ButtonStyle.Danger)
        .setDisabled(true);

    const row = new ActionRowBuilder().addComponents(button1, button2);
    let embed = new EmbedBuilder()
        
        .setColor(0xbf8e06)
        .setDescription(`
### ${title}

💵 Total Spent: \`$${spent.toFixed(2)}\`
💰 Shares: \`${shares.toFixed(2)}\`
💸 Entry: \`$${avg.toFixed(2)}/share\`

🤔 Choice: \`${choice}\`
❓ Side: \`${side}\`
🛒 Market Link: [Open](https://polymarket.com/event/${slug})
🕵️ User: \`${name ?? addr}\`
🔗 Txn: [Link](https://polygonscan.com/tx/${txn})
`)
    let client;
    if (spent >= 100000) {
        client = whaleWhClient
    } else if (spent >= 10000) {
        client= biggerWhClient 
    }else {
        client = webhookClient
    }
    client.send({
        embeds: [embed],
        components: [row],  
    });
}


