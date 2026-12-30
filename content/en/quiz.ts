import type { QuizSituation } from "../types.ts";

export const quizSituations: QuizSituation[] = [
  {
    id: 1,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 12 45",
      lines: ["Your parcel is on hold. Pay the [[1:€1.99]] fee [[2:within 24 hours]]: [[3:my-parcel-to-pay…]]"],
    },
    isScam: true,
    clues: [
      "A small sum, so that you do not become suspicious.",
      "A rush, so that you do not stop to think.",
      "A link, which opens a fake website.",
    ],
    explanation: "The scammer does not want your €1.99. They want your bank card number. For a real parcel, look at the tracking in your order.",
    scamSlug: "faux-sms",
  },
  {
    id: 2,
    channel: "phone",
    message: {
      kind: "call",
      caller: "“{bank|Your bank}”",
      turns: [
        { speaker: "caller", text: "Hello, this is the [[1:fraud department]], {bank|your bank}. A payment of €890 [[2:is going through]]." },
        { speaker: "you", text: "That is not me!" },
        { speaker: "caller", text: "[[3:Give me the code you received by text]] to cancel it." },
      ],
    },
    isScam: true,
    clues: [
      "They call you when you have not asked for anything.",
      "They frighten you with a payment to stop at once.",
      "A bank never asks for a code.",
    ],
    explanation: "This code does not cancel the payment. It approves it. Hang up, then call your bank with the number on the back of your card.",
    scamSlug: "faux-conseiller-bancaire",
  },
  {
    id: 3,
    channel: "sms",
    context: "You made this appointment last week.",
    message: {
      kind: "sms",
      sender: "Doctor's surgery",
      lines: ["Reminder: [[1:appointment on Tuesday at 10.30 am]] with your doctor. If you cannot come, [[2:please call the surgery]]."],
    },
    isScam: false,
    clues: [
      "You know about this appointment: you made it yourself.",
      "No link, no request for money or a code. You call the surgery with the number you already have.",
    ],
    explanation: "This message reminds you of something you already know and asks you for nothing.",
  },
  {
    id: 4,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 70 88",
      lines: ["Hi Mum, my phone is broken, [[1:this is my new number]]. [[2:Can you send me some money?]] [[3:It's urgent.]]"],
    },
    isScam: true,
    clues: [
      "A new number, which you cannot recognise.",
      "A request for money.",
      "A rush, to stop you from checking.",
    ],
    explanation: "Call your child on their usual number. If they answer, you will know at once that the message was fake.",
    scamSlug: "faux-proche",
  },
  {
    id: 5,
    channel: "email",
    message: {
      kind: "email",
      senderName: "Refund department",
      senderAddress: "[[1:info@my-quick-refund…]]",
      subject: "Your refund is ready",
      lines: ["Hello,", "You are entitled to [[2:a refund of €138]]. [[3:Please enter your bank card number.]]"],
      button: "Receive my money",
    },
    isScam: true,
    clues: [
      "The address does not match any organisation you know.",
      "A nice surprise that you were not expecting.",
      "Nobody needs a card number to pay you back.",
    ],
    explanation: "An organisation that owes you money does not need your card number. Check in your customer account, going there by yourself.",
    scamSlug: "faux-mail",
  },
  {
    id: 6,
    channel: "email",
    context: "You receive this e-mail every month. It contains no link and no attachment.",
    message: {
      kind: "email",
      senderName: "{bank|Your bank}",
      senderAddress: "(the same address as every month)",
      subject: "Your statement is available",
      lines: ["Hello,", "[[1:Your statement is available.]] Log in to your customer account [[2:as usual]]."],
    },
    isScam: false,
    clues: [
      "A familiar message, without a threat and without a rush.",
      "No link: you go to your customer account by yourself.",
    ],
    explanation: "They ask for no click, no code and no money. You open your customer account yourself, like every other time.",
  },
  {
    id: 7,
    channel: "phone",
    message: {
      kind: "call",
      caller: "“{bank|Your bank}”",
      turns: [
        { speaker: "caller", text: "Your card has been hacked. [[1:A courier will come]] and collect your card [[2:to make it safe]]." },
        { speaker: "you", text: "At my home?" },
        { speaker: "caller", text: "Yes, [[3:in half an hour]]. Put it in an envelope with your PIN." },
      ],
    },
    isScam: true,
    clues: [
      "You never hand your card to anyone. A bank does not send a courier to collect it.",
      "A card is blocked remotely. Nobody needs to come and take it.",
      "Everything goes very fast, so that you have no time to call your bank.",
    ],
    explanation: "The courier works with the scammer, sometimes without knowing it. Do not open the door, and call your bank with the number you know.",
    scamSlug: "faux-conseiller-bancaire",
  },
  {
    id: 8,
    channel: "internet",
    context: "You are reading the news online. This page opens suddenly, with an alarm.",
    message: {
      kind: "screen",
      title: "[[1:Your computer is infected!]]",
      lines: ["[[2:Do not turn it off.]]", "[[3:Call this number]]: 01 99 00 58 26"],
    },
    isScam: true,
    clues: [
      "A frightening message.",
      "A strange order. Turning off the computer would make the page disappear.",
      "A number to call. A real security message does not show one.",
    ],
    explanation: "Your computer is fine: this is a web page. Turn it off, turn it on again, and do not call.",
    scamSlug: "faux-depannage",
  },
  {
    id: 9,
    channel: "phone",
    context: "You left a prescription at your pharmacy this morning.",
    message: {
      kind: "call",
      caller: "Your pharmacy",
      turns: [
        { speaker: "caller", text: "Hello, this is your pharmacy. [[1:Your medicine is ready.]]" },
        { speaker: "you", text: "Thank you, do I need to do anything?" },
        { speaker: "caller", text: "No, [[2:come whenever you like]] before 7 pm." },
      ],
    },
    isScam: false,
    clues: [
      "You were expecting this call.",
      "They ask for no money, no code and no information.",
    ],
    explanation: "You left a prescription this morning: the call makes sense, and they ask you for nothing.",
  },
  {
    id: 10,
    channel: "sms",
    message: {
      kind: "sms",
      sender: "06 39 98 33 90",
      lines: ["Unpaid fine. [[1:Final reminder before the price goes up]]: [[2:settle-my-fine…]]"],
    },
    isScam: true,
    clues: [
      "A threat, to make you pay quickly.",
      "A link that is not the official website. In France, the real one is amendes.gouv.fr.",
    ],
    explanation: "Never pay a fine from a link you received. Type amendes.gouv.fr yourself. The French agency that handles fines says it never sends text messages.",
    scamSlug: "faux-sms",
  },
];
