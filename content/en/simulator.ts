import type { PhoneEvent } from "../types.ts";

export const phoneEvents: PhoneEvent[] = [
  {
    id: "fine",
    time: "8:30",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 72 05",
      lines: ["Unpaid parking. Pay €17 today to avoid €50: parking-payment…"],
    },
    choices: [
      { text: "Pay, €17 is not much", isSafe: false, result: "The real price is your card number. The scammer would use it for large purchases." },
      { text: "Type stationnement.gouv.fr myself to check", isSafe: true, result: "Very good. In France, it is the official website, and you are the one choosing the way." },
      { text: "Reply “I do not have a car”", isSafe: false, result: "The scammer does not care. But they now know that your number is in use." },
    ],
  },
  {
    id: "parcel",
    time: "9:12",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 41 27",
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
    isScam: true,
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
    isScam: false,
    context: "You have an appointment at the dentist’s on Thursday.",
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
    id: "real-parcel",
    time: "12:10",
    isScam: false,
    context: "You ordered a book on Monday. It was due to arrive today.",
    message: {
      kind: "sms",
      sender: "Delivery",
      lines: ["Your parcel is in your letterbox. Have a nice day."],
    },
    choices: [
      { text: "Go and look in the letterbox", isSafe: true, result: "Yes. You were expecting this parcel, and there is no link and nothing to pay." },
      { text: "Report it to 33700", isSafe: false, result: "No need: this message is normal. But being careful is a good habit." },
    ],
  },
  {
    id: "training",
    time: "13:15",
    isScam: true,
    message: {
      kind: "call",
      caller: "Unknown number: 01 99 00 27 64",
      turns: [
        { speaker: "caller", text: "Hello, you have money left in your training account. I can sign you up before it is lost." },
        { speaker: "you", text: "Lost?" },
        { speaker: "caller", text: "Yes, on Friday. I only need your social security number." },
      ],
    },
    choices: [
      { text: "Give my social security number", isSafe: false, result: "With this number, the scammer can act in your place and empty your training account." },
      { text: "Ask them to call back tomorrow", isSafe: false, result: "They will call back, and they will insist. You owe them nothing: hang up." },
      { text: "Hang up", isSafe: true, result: "Perfect. Your rights will not disappear. To see them, type moncompteformation.gouv.fr." },
    ],
  },
  {
    id: "son",
    time: "14:05",
    isScam: true,
    message: {
      kind: "sms",
      sender: "06 39 98 65 10",
      lines: ["Dad, this is my temporary number, I dropped my phone in water.", "I have a bill to pay today, could you lend me €780? I’ll send you the bank details."],
    },
    choices: [
      { text: "Ask “Is that you, Julien?”", isSafe: false, result: "The scammer will answer “Yes, it’s Julien”. You have just given them the first name." },
      { text: "Call my child on their usual number", isSafe: true, result: "Exactly. If they pick up, everything is clear in ten seconds." },
      { text: "Make the transfer, they are in a hurry", isSafe: false, result: "A bank transfer is very hard to get back. The rush is there to stop you from calling." },
    ],
  },
  {
    id: "shop",
    time: "15:20",
    isScam: true,
    message: {
      kind: "email",
      senderName: "Garden clearance",
      senderAddress: "promo@garden-clearance…",
      subject: "Only 10 minutes left!",
      lines: ["Hello,", "Garden furniture: €79 instead of €690. Last items."],
      button: "Order",
    },
    choices: [
      { text: "Order quickly, the offer is too good", isSafe: false, result: "Exactly, it is too good. The money goes, and the furniture never arrives." },
      { text: "Tap the button, just to look", isSafe: false, result: "The website is beautiful, the countdown is running, and you want it more and more. Check before you go there." },
      { text: "Look up the name of the website with the word “scam”", isSafe: true, result: "Well done. One minute of searching, and you know who you are dealing with." },
    ],
  },
  {
    id: "prize",
    time: "15:50",
    isScam: true,
    context: "This morning, you took part in the prize draw of a famous traveller.",
    message: {
      kind: "sms",
      app: "social",
      sender: "voyages_de_max_official…",
      lines: ["You are the winner! A weekend by the sea for two.", "Send a photo of your bank card to confirm your name."],
    },
    choices: [
      { text: "Send the photo of the card", isSafe: false, result: "With the numbers on the card, the scammer can shop in your place. No prize draw needs them." },
      { text: "Ask if he is the real one", isSafe: false, result: "He will say yes. A fake account always has a good answer." },
      { text: "Open Max’s real account myself", isSafe: true, result: "Well spotted. The real account does not have the word “official” in its name, and the draw has not taken place yet." },
    ],
  },
  {
    id: "health",
    time: "16:30",
    isScam: true,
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
    id: "daughter",
    time: "17:20",
    isScam: false,
    context: "Your daughter Sophie is saved in your contacts.",
    message: {
      kind: "call",
      caller: "Sophie (my daughter)",
      turns: [
        { speaker: "caller", text: "Hi! I will drop by later. Shall I get you some bread?" },
        { speaker: "you", text: "Yes, a baguette, thank you." },
        { speaker: "caller", text: "All right, see you soon." },
      ],
    },
    choices: [
      { text: "Wait for her calmly", isSafe: true, result: "Yes. It is her usual number, and she asks you for nothing." },
      { text: "Call her back to check", isSafe: false, result: "It was not necessary here: she is calling from her usual number, and she asks for nothing. But checking never hurts." },
    ],
  },
  {
    id: "code",
    time: "17:45",
    isScam: true,
    context: "A minute ago, you received a WhatsApp code by text that you had not asked for.",
    message: {
      kind: "sms",
      app: "whatsapp",
      sender: "Jean-Paul",
      lines: ["Hi! I typed the wrong number, a WhatsApp code was sent to you. Can you give it to me?"],
    },
    choices: [
      { text: "Give him the code, he needs it", isSafe: false, result: "This code opens your own account. The scammer would then write to all your contacts." },
      { text: "Call Jean-Paul", isSafe: true, result: "Well spotted. He wrote nothing: his account is stolen. Your call protects you both." },
      { text: "Reply “Is it really you?”", isSafe: false, result: "The scammer will always say yes. Only his voice can answer you." },
    ],
  },
  {
    id: "neighbour",
    time: "18:10",
    isScam: false,
    context: "Your neighbour Monique is saved in your contacts.",
    message: {
      kind: "call",
      caller: "Monique (neighbour)",
      turns: [
        { speaker: "caller", text: "Good evening! I have a parcel for you, the driver left it with me." },
        { speaker: "you", text: "That’s kind of you, I’ll come and get it." },
        { speaker: "caller", text: "Whenever you like, I’m at home." },
      ],
    },
    choices: [
      { text: "Go and collect the parcel", isSafe: true, result: "Yes. You know Monique, and she asks you for nothing." },
      { text: "Hang up at once", isSafe: false, result: "It was not necessary: you know her voice and she asks for nothing. But hanging up never puts you in danger." },
    ],
  },
  {
    id: "video",
    time: "18:40",
    isScam: true,
    message: {
      kind: "call",
      isVideo: true,
      caller: "06 39 98 44 02",
      turns: [
        { speaker: "caller", text: "Hello, it’s Nadia, your niece! I am stuck at the station, without my card." },
        { speaker: "caller", text: "Can you send me €300? I will pay you back tomorrow." },
      ],
    },
    choices: [
      { text: "Send €300, I can see her face", isSafe: false, result: "A face and a voice can be copied by a computer. The money would go to a scammer." },
      { text: "Ask her if it is really her", isSafe: false, result: "The scammer will say yes. You cannot check a picture by asking it." },
      { text: "Hang up, and call Nadia on her number", isSafe: true, result: "Perfect. Nadia is at home. Someone copied her face from her online videos." },
    ],
  },
  {
    id: "investment",
    time: "19:05",
    isScam: true,
    message: {
      kind: "sms",
      sender: "“Winning savings” group",
      lines: ["Welcome! Yesterday, each member earned €320 with bitcoin.", "Start tonight with €250. Guaranteed gain."],
    },
    choices: [
      { text: "Try with €250, just to see", isSafe: false, result: "The money would be lost. And if you “win” at first, it is to make you invest more." },
      { text: "Ask how it works", isSafe: false, result: "A very friendly “adviser” will write to you every day. That is how the scam begins." },
      { text: "Leave the group and block it", isSafe: true, result: "Very good. A guaranteed gain does not exist." },
    ],
  },
];
