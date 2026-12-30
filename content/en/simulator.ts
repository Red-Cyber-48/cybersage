import type { PhoneEvent } from "../types.ts";

export const phoneEvents: PhoneEvent[] = [
  {
    id: "parcel",
    time: "9:12",
    message: {
      kind: "sms",
      sender: "06 39 98 41 27",
      lines: ["Delivery failed: your parcel goes back tomorrow. Choose a new time (€0.95): new-parcel-slot…"],
    },
    choices: [
      { text: "Tap the link", isSafe: false, result: "The link opens a page that imitates a delivery company and asks for your card. In real life, close the page without typing anything." },
      { text: "Reply “I am not expecting anything”", isSafe: false, result: "The scammer now knows that your number is in use. More messages may follow." },
      { text: "Forward to 33700 and delete", isSafe: true, result: "Perfect. In France, the text is now reported, and it can no longer tempt you." },
    ],
  },
  {
    id: "bank",
    time: "10:40",
    message: {
      kind: "call",
      caller: "“{bank|Your bank}”",
      turns: [
        { speaker: "caller", text: "Hello, security department. A notification has just arrived in your app. Approve it to cancel the fraud." },
        { speaker: "you", text: "To cancel it, are you sure?" },
        { speaker: "caller", text: "Absolutely. Be quick, I will stay on the line." },
      ],
    },
    choices: [
      { text: "Approve it in the app", isSafe: false, result: "Approving means saying yes to a payment. The money would be gone. In real life, call your bank at once." },
      { text: "Hang up and call my bank", isSafe: true, result: "Well done. You choose the number, so you are talking to your real bank." },
      { text: "Stay on the line to hear more", isSafe: false, result: "The longer the call, the stronger the pressure. You are always allowed to hang up." },
    ],
  },
  {
    id: "dentist",
    time: "11:25",
    context: "You have an appointment at the dentist's on Thursday.",
    message: {
      kind: "sms",
      sender: "Dental surgery",
      lines: ["Hello, this is a reminder of your appointment on Thursday at 2 pm. See you soon."],
    },
    choices: [
      { text: "Keep the message", isSafe: true, result: "Yes. You know about this appointment, and they ask you for nothing." },
      { text: "Report it to 33700", isSafe: false, result: "No need: this message is normal. No link, no money, no surprise. Being careful is never a problem." },
    ],
  },
  {
    id: "son",
    time: "14:05",
    message: {
      kind: "sms",
      sender: "06 39 98 65 10",
      lines: ["Dad, this is my temporary number, I dropped my phone in water.", "I have a bill to pay today, could you lend me €780? I'll send you the bank details."],
    },
    choices: [
      { text: "Ask “Is that you, Julien?”", isSafe: false, result: "The scammer will answer “Yes, it's Julien”. You have just given them the first name." },
      { text: "Call my child on their usual number", isSafe: true, result: "Exactly. If they pick up, everything is clear in ten seconds." },
      { text: "Make the transfer, they are in a hurry", isSafe: false, result: "A bank transfer is very hard to get back. The rush is there to stop you from calling." },
    ],
  },
  {
    id: "health",
    time: "16:30",
    message: {
      kind: "email",
      senderName: "Health insurance",
      senderAddress: "contact@health-update…",
      subject: "Your file is incomplete",
      lines: ["Hello,", "If you do not update it before tonight, your refunds will be suspended."],
      button: "Update my file",
    },
    choices: [
      { text: "Tap the button", isSafe: false, result: "The button leads to a fake form. Everything you type there goes to the scammer." },
      { text: "Close the e-mail and open my ameli account myself", isSafe: true, result: "Very good. If there really is a problem with your file, that is where you will see it." },
      { text: "Call the number at the bottom of the e-mail", isSafe: false, result: "That number belongs to the scammer. Use a number you already have." },
    ],
  },
  {
    id: "neighbour",
    time: "18:10",
    context: "Your neighbour Monique is saved in your contacts.",
    message: {
      kind: "call",
      caller: "Monique (neighbour)",
      turns: [
        { speaker: "caller", text: "Good evening! I have a parcel for you, the driver left it with me." },
        { speaker: "you", text: "That's kind of you, I'll come and get it." },
        { speaker: "caller", text: "Whenever you like, I'm at home." },
      ],
    },
    choices: [
      { text: "Go and collect the parcel", isSafe: true, result: "Yes. You know Monique, and she asks you for nothing." },
      { text: "Hang up at once", isSafe: false, result: "It was not necessary: you know her voice and she asks for nothing. But hanging up never puts you in danger." },
    ],
  },
];
