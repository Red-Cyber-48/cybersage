import type { LessonQuestion } from "../types.ts";

/**
 * Six questions for each scam: three are drawn each time (see components/Lesson.tsx).
 * The key is the address of the scam page. New questions go at the end of a list:
 * the site remembers the ones already shown by their position.
 */
export const lessonQuestions: Record<string, LessonQuestion[]> = {
  "faux-conseiller-bancaire": [
    {
      question: "“Your bank” calls and asks for the code you received by text. What do you do?",
      choices: [
        { text: "I hang up, then call the number on the back of my card", isCorrect: true },
        { text: "I give the code to block the payment", isCorrect: false },
        { text: "I only give half of the code", isCorrect: false },
      ],
      explanation: "This code approves a payment, it does not cancel it. A bank never asks for it.",
    },
    {
      question: "Your bank’s real number appears on the screen. Is that proof?",
      choices: [
        { text: "Yes, the number displayed is always true", isCorrect: false },
        { text: "No, the number displayed can be faked", isCorrect: true },
      ],
      explanation: "Scammers know how to display a bank’s number. The only safe way is to call back yourself.",
    },
    {
      question: "They say a courier is coming to collect your card. What do you do?",
      choices: [
        { text: "I cut my card in half and hand it over", isCorrect: false },
        { text: "I hand it over, but without the PIN", isCorrect: false },
        { text: "I hand over nothing and call my bank", isCorrect: true },
      ],
      explanation: "Even cut in half, a card can still be used. A bank sends nobody to collect it.",
    },
    {
      question: "What happens if you approve it?",
      message: {
        kind: "call",
        caller: "“{bank|Your bank}”",
        turns: [
          { speaker: "caller", text: "To cancel the fraud, approve the notification that has just arrived in your app." },
        ],
      },
      choices: [
        { text: "The fraud is cancelled", isCorrect: false },
        { text: "The scammer’s payment is accepted", isCorrect: true },
        { text: "Nothing, it is just a check", isCorrect: false },
      ],
      explanation: "Approving means saying yes to a payment. To cancel a fraud, you have nothing to approve.",
    },
    {
      question: "They ask you to move your money to a “safe account”. What do you think?",
      choices: [
        { text: "It is more careful, I accept", isCorrect: false },
        { text: "That account belongs to the scammer", isCorrect: true },
      ],
      explanation: "Your bank does not need you to move your money in order to protect it.",
    },
    {
      question: "The caller knows your name, your address and your bank. What does it prove?",
      choices: [
        { text: "Nothing, these details go around", isCorrect: true },
        { text: "It really is my bank", isCorrect: false },
      ],
      explanation: "Customer files are sometimes stolen. Scammers use them to sound serious.",
    },
  ],
  "appel-allo": [
    {
      question: "You say “Hello?” and nobody answers. What do you do?",
      choices: [
        { text: "I hang up", isCorrect: true },
        { text: "I call back to find out who it was", isCorrect: false },
        { text: "I give my name to get the conversation going", isCorrect: false },
      ],
      explanation: "Calling back can be expensive, and giving your name helps the scammer. Hanging up is enough.",
    },
    {
      question: "You said “Hello” to a stranger. Is your bank account in danger?",
      choices: [
        { text: "Yes, I must block my card", isCorrect: false },
        { text: "No, saying “Hello” does not empty an account", isCorrect: true },
      ],
      explanation: "You gave no code and no card. There is nothing to block.",
    },
    {
      question: "An unknown number is ringing. What is the most peaceful habit?",
      choices: [
        { text: "Let it ring and wait for a message", isCorrect: true },
        { text: "Pick up quickly, just in case", isCorrect: false },
      ],
      explanation: "Someone who really needs you will leave a message.",
    },
    {
      question: "You find this call on your phone. Why should you not call back?",
      message: {
        kind: "call",
        caller: "Unknown number: 01 99 00 63 08",
        turns: [
          { speaker: "caller", text: "(it rings once, then nothing)" },
        ],
      },
      choices: [
        { text: "The person is probably busy", isCorrect: false },
        { text: "The number may be expensive", isCorrect: true },
      ],
      explanation: "The scammer rings only once so that you call back. If it matters, they will leave a message.",
    },
    {
      question: "You pick up an unknown number. Who should introduce themselves first?",
      choices: [
        { text: "The person who is calling", isCorrect: true },
        { text: "Me, by giving my name", isCorrect: false },
      ],
      explanation: "They are the ones calling you. Wait until they say who they are.",
    },
    {
      question: "These calls keep coming. How do you report them in France?",
      choices: [
        { text: "I call back to complain", isCorrect: false },
        { text: "I text “spam vocal” and the number to 33700", isCorrect: true },
        { text: "I answer every time to discourage them", isCorrect: false },
      ],
      explanation: "Calling back or answering shows that your number is in use. 33700 is there to report these calls.",
    },
  ],
  "faux-proche": [
    {
      question: "“Mum, it’s me, I have a new number.” What is the first thing to do?",
      choices: [
        { text: "Save the new number", isCorrect: false },
        { text: "Call my child on their old number", isCorrect: true },
        { text: "Ask how much they need", isCorrect: false },
      ],
      explanation: "If they answer on their usual number, the message was fake. You know within a minute.",
    },
    {
      question: "The voice sounds like your daughter’s. Is it really her?",
      choices: [
        { text: "Yes, a voice cannot lie", isCorrect: false },
        { text: "Not necessarily, a computer can copy a voice", isCorrect: true },
      ],
      explanation: "This is why a family password is useful: the scammer does not know it.",
    },
    {
      question: "“Whatever you do, tell nobody.” What does it mean to you?",
      choices: [
        { text: "It is a family secret, I keep it", isCorrect: false },
        { text: "It is a sign of a scam, I talk about it at once", isCorrect: true },
      ],
      explanation: "The secret is there to isolate you. Talking to someone breaks the trap.",
    },
    {
      question: "Which detail should alert you the most?",
      message: {
        kind: "sms",
        sender: "06 39 98 52 76",
        lines: ["Grandpa, it’s your granddaughter. My phone is broken, write to me here.", "Could you buy me two gift cards and send me the codes?"],
      },
      choices: [
        { text: "The phone is broken", isCorrect: false },
        { text: "No first name, and a request for gift cards", isCorrect: true },
        { text: "It is a text, not a call", isCorrect: false },
      ],
      explanation: "The scammer does not know the first name. And once you have given the code, a gift card cannot be recovered.",
    },
    {
      question: "What is a family password for?",
      choices: [
        { text: "To check that it really is a relative", isCorrect: true },
        { text: "To open the family computer", isCorrect: false },
        { text: "To pay faster", isCorrect: false },
      ],
      explanation: "Choose a simple word, and share it face to face. If the caller does not know it, hang up.",
    },
    {
      question: "A “lawyer” says your son has had an accident. He is sending someone to collect money at your home. What do you do?",
      choices: [
        { text: "I get the money ready, to save time", isCorrect: false },
        { text: "I ask for a receipt", isCorrect: false },
        { text: "I hang up and call my son", isCorrect: true },
      ],
      explanation: "After an accident, nobody comes to your home to collect money. If someone turns up at the door, do not open and call the police: 17 in France.",
    },
  ],
  "faux-sms": [
    {
      question: "A text asks for €1.99 to release a parcel. What does the scammer really want?",
      choices: [
        { text: "My €1.99", isCorrect: false },
        { text: "My bank card number", isCorrect: true },
        { text: "My address, to deliver it", isCorrect: false },
      ],
      explanation: "The small sum is there to reassure you. The card will then be used for large purchases.",
    },
    {
      question: "“Your French health card, the carte Vitale, expires tonight,” says a text. Is it possible?",
      choices: [
        { text: "Yes, I must renew it quickly", isCorrect: false },
        { text: "No, a carte Vitale has no expiry date", isCorrect: true },
      ],
      explanation: "The French health insurance says so. If in doubt, open your ameli account yourself.",
    },
    {
      question: "In France, where do you forward a suspicious text?",
      choices: [
        { text: "To 33700", isCorrect: true },
        { text: "To the sender of the text", isCorrect: false },
      ],
      explanation: "33700 is the French number for reporting unwanted texts and calls.",
    },
    {
      question: "You really are expecting a parcel. What do you do?",
      message: {
        kind: "sms",
        sender: "06 39 98 18 62",
        lines: ["Your parcel does not fit in the letterbox. Choose another day: my-delivery-slot…"],
      },
      choices: [
        { text: "I tap the link, since I am expecting a parcel", isCorrect: false },
        { text: "I look at the tracking in my order", isCorrect: true },
        { text: "I reply with my address", isCorrect: false },
      ],
      explanation: "The scammer writes to thousands of people. Some of them are bound to be expecting a parcel. Only the tracking in your order is reliable.",
    },
    {
      question: "You tapped the link, but you did not type anything. What do you do?",
      choices: [
        { text: "I close the page and fill in nothing", isCorrect: true },
        { text: "I fill in the form to get out of it", isCorrect: false },
      ],
      explanation: "Most of the time, the danger comes from what you type or install. Close the page, and accept no download.",
    },
    {
      question: "A text appears in the same conversation as the real messages from your phone company. Is it safe?",
      choices: [
        { text: "Yes, otherwise it would be somewhere else", isCorrect: false },
        { text: "No, the sender’s name can be imitated", isCorrect: true },
      ],
      explanation: "The phone sorts messages by the name displayed. A scammer can copy that name.",
    },
  ],
  "vol-de-compte-whatsapp": [
    {
      question: "A friend asks you to vote for a child. You have to type a code. What do you do?",
      choices: [
        { text: "I vote, it is a kind thing to do", isCorrect: false },
        { text: "I call my friend", isCorrect: true },
        { text: "I send the link to other friends", isCorrect: false },
      ],
      explanation: "No contest needs a WhatsApp code. Her account is probably stolen: your call will help her.",
    },
    {
      question: "Which detail shows that this is a trap?",
      message: {
        kind: "sms",
        app: "whatsapp",
        sender: "Monique",
        lines: ["Hello, how are you?", "I sent you a six-digit code by mistake. Can you give it back to me?"],
      },
      choices: [
        { text: "She asks for a code", isCorrect: true },
        { text: "She says hello", isCorrect: false },
        { text: "She writes on WhatsApp", isCorrect: false },
      ],
      explanation: "This code opens your own account. It never arrives on your phone by mistake.",
    },
    {
      question: "You receive a WhatsApp code that you did not ask for. What do you do?",
      choices: [
        { text: "I reply to the message", isCorrect: false },
        { text: "I keep it to myself, and do nothing", isCorrect: true },
        { text: "I give it to the person who asks for it", isCorrect: false },
      ],
      explanation: "Someone is trying to open your account. Without this code, they stay out.",
    },
    {
      question: "How can you know if someone else is reading your messages?",
      choices: [
        { text: "WhatsApp becomes slower", isCorrect: false },
        { text: "I look at “Linked devices” in the settings", isCorrect: true },
        { text: "It is impossible to know", isCorrect: false },
      ],
      explanation: "The list shows every device open on your account. Log out those you do not know.",
    },
    {
      question: "Your account was stolen. Who should you warn?",
      choices: [
        { text: "My contacts, quickly", isCorrect: true },
        { text: "Nobody, it is embarrassing", isCorrect: false },
      ],
      explanation: "The scammer will ask them for money in your name. A call or a text is enough to protect them.",
    },
    {
      question: "What is two-step verification for?",
      choices: [
        { text: "To receive messages twice", isCorrect: false },
        { text: "To pay faster", isCorrect: false },
        { text: "To add a password that only you know", isCorrect: true },
      ],
      explanation: "Even with the code received by text, the scammer then cannot take your account on their phone.",
    },
  ],
  "voix-et-videos-truquees": [
    {
      question: "Your grandson video calls you from an unknown number. He wants €500. What do you do?",
      choices: [
        { text: "I send the money, I can see that it is him", isCorrect: false },
        { text: "I hang up and I call him on his usual number", isCorrect: true },
        { text: "I ask him to move his head", isCorrect: false },
      ],
      explanation: "A face can be copied, even when it moves. His usual number leads you to the real person.",
    },
    {
      question: "Which detail should worry you the most?",
      message: {
        kind: "screen",
        look: "page",
        address: "easy-income…",
        title: "A famous actress tells all",
        lines: ["On video: “I invested €250. Today I earn €4,000 a month, with no risk.”"],
      },
      choices: [
        { text: "A large gain, with no risk", isCorrect: true },
        { text: "It is a video", isCorrect: false },
        { text: "She is famous", isCorrect: false },
      ],
      explanation: "A large gain with no risk does not exist. The face and the voice of this actress may be fake.",
    },
    {
      question: "The video is perfect, without any flaw. Is it real?",
      choices: [
        { text: "Yes, you can always see a fake", isCorrect: false },
        { text: "Not necessarily, I must check another way", isCorrect: true },
      ],
      explanation: "Fakes are getting better and better. Look for who posted the video, and what they want from you.",
    },
    {
      question: "Someone threatens to post a fake video of you if you do not pay. What do you do?",
      choices: [
        { text: "I pay just once", isCorrect: false },
        { text: "I explain that the video is fake", isCorrect: false },
        { text: "I do not reply, I keep the messages and I talk about it", isCorrect: true },
      ],
      explanation: "Paying or replying encourages the scammer. With the messages, you can report it to the police.",
    },
    {
      question: "Which is the best family password?",
      choices: [
        { text: "The first name of the youngest child", isCorrect: false },
        { text: "A funny word that only the family knows", isCorrect: true },
        { text: "Grandpa’s date of birth", isCorrect: false },
      ],
      explanation: "Names and dates can be found on the internet. An unexpected word, said face to face, stays between you.",
    },
    {
      question: "A fake photo of you is on a social network. Where do you start?",
      choices: [
        { text: "I keep evidence, then I report it to the website", isCorrect: true },
        { text: "I get angry in the comments", isCorrect: false },
        { text: "I close my account, without keeping anything", isCorrect: false },
      ],
      explanation: "Take a photo of the screen and note the address of the page. Then the “Report” button asks for its removal.",
    },
  ],
  "fausse-amende": [
    {
      question: "What do you do with this text?",
      message: {
        kind: "sms",
        sender: "06 39 98 29 83",
        lines: ["Final reminder: unpaid parking. Settle €17 here: pay-my-parking…"],
      },
      choices: [
        { text: "I pay quickly, before the price goes up", isCorrect: false },
        { text: "I type the official website address myself", isCorrect: true },
        { text: "I reply that I do not have a car", isCorrect: false },
      ],
      explanation: "The link in a text proves nothing. By typing the address yourself, you reach the real website.",
    },
    {
      question: "A text asks you to pay a French fine. Can it be real?",
      choices: [
        { text: "Yes, if the sum is small", isCorrect: false },
        { text: "Yes, if a speed camera caught me", isCorrect: false },
        { text: "No, the agency for fines never sends texts", isCorrect: true },
      ],
      explanation: "This French State agency is called ANTAI. It says so on its official website.",
    },
    {
      question: "Which of these addresses is for paying a real French fine?",
      choices: [
        { text: "amendes-gouv.payment…", isCorrect: false },
        { text: "amendes.gouv.fr", isCorrect: true },
        { text: "amendes.gouv.fr.settle…", isCorrect: false },
      ],
      explanation: "The end of the name is what counts. It must be .gouv.fr, with dots and nothing after it.",
    },
    {
      question: "This letter arrived in your letterbox. Is that proof?",
      message: {
        kind: "letter",
        sender: "Collection department",
        title: "Fine to pay: €90",
        lines: ["Without payment within 48 hours, the sum will be doubled.", "Photograph this code to pay."],
        code: "my-notice-to-pay…",
      },
      choices: [
        { text: "Yes, scammers do not send paper", isCorrect: false },
        { text: "No, a letter can also be fake", isCorrect: true },
      ],
      explanation: "Fake fines also come by post. Do not photograph the code: type amendes.gouv.fr yourself.",
    },
    {
      question: "What is a QR code?",
      choices: [
        { text: "A link hidden in a drawing", isCorrect: true },
        { text: "Proof that a document is official", isCorrect: false },
        { text: "The secret number of the fine", isCorrect: false },
      ],
      explanation: "Anyone can make one. Be as careful as you would be with a link.",
    },
    {
      question: "You gave your card number on a fake website for fines. What do you do first?",
      choices: [
        { text: "I wait for my next statement", isCorrect: false },
        { text: "I write to the website to be paid back", isCorrect: false },
        { text: "I block my card and call my bank", isCorrect: true },
      ],
      explanation: "The faster you act, the less the scammer can spend. Keep the message too, as evidence.",
    },
  ],
  "faux-mail": [
    {
      question: "Which of these addresses is a French State website?",
      choices: [
        { text: "impots.gouv.fr.my-file…", isCorrect: false },
        { text: "www.impots.gouv.fr", isCorrect: true },
        { text: "impots-gouv-fr.refund…", isCorrect: false },
      ],
      explanation: "The end of the name is what counts. It must be .gouv.fr, with dots.",
    },
    {
      question: "An e-mail announces a refund and asks for your card number. Does it make sense?",
      choices: [
        { text: "Yes, they need to know where to send the money", isCorrect: false },
        { text: "No, nobody needs my card to pay me back", isCorrect: true },
      ],
      explanation: "Your card number is for paying. Whoever asks for it wants to take, not to give.",
    },
    {
      question: "You are not sure about an e-mail from your energy supplier. What do you do?",
      choices: [
        { text: "I click, then see whether the website looks real", isCorrect: false },
        { text: "I close the e-mail and go to the website myself", isCorrect: true },
      ],
      explanation: "A fake website can be a perfect copy. Only the way you choose yourself is safe.",
    },
    {
      question: "What do you do with this e-mail?",
      message: {
        kind: "email",
        senderName: "Your electricity supplier",
        senderAddress: "bill@energy-customer-service…",
        subject: "Unpaid bill",
        lines: ["Hello,", "Your bill is attached. Without payment today, your power will be cut off."],
        button: "Open the bill",
      },
      choices: [
        { text: "I open the bill to have a look", isCorrect: false },
        { text: "I reply to ask for more time", isCorrect: false },
        { text: "I do not open it, and I go to my customer account", isCorrect: true },
      ],
      explanation: "An unexpected attachment can be dangerous. If there is a bill for you, you will see it in your customer account.",
    },
    {
      question: "What should you look at to know who is really writing?",
      choices: [
        { text: "The logo", isCorrect: false },
        { text: "The words after the @ sign", isCorrect: true },
        { text: "The name displayed", isCorrect: false },
      ],
      explanation: "A logo can be copied, and a name can be made up. The address tells you more, even if it can also be faked.",
    },
    {
      question: "You typed your password on a fake website. What do you do first?",
      choices: [
        { text: "I change it at once, on the real website", isCorrect: true },
        { text: "I wait and see if something happens", isCorrect: false },
        { text: "I delete the e-mail", isCorrect: false },
      ],
      explanation: "Also change it everywhere you use the same one. If it was for your bank, call them.",
    },
  ],
  "faux-depannage": [
    {
      question: "The screen turns red and an alarm sounds. What do you do first?",
      choices: [
        { text: "I call the number on the screen", isCorrect: false },
        { text: "I turn off the computer with its button", isCorrect: true },
        { text: "I pay for the repair", isCorrect: false },
      ],
      explanation: "It is just a web page. Turning off the computer makes it disappear.",
    },
    {
      question: "A “technician” wants you to install a program. Why is it dangerous?",
      choices: [
        { text: "They could use my computer in my place", isCorrect: true },
        { text: "It slows the computer down", isCorrect: false },
      ],
      explanation: "With this program, they see your screen and can open your accounts.",
    },
    {
      question: "Who can you ask for help if your computer worries you?",
      choices: [
        { text: "The number I found in the message", isCorrect: false },
        { text: "Someone close, or a repairer I know", isCorrect: true },
      ],
      explanation: "Choose the person who helps you. Do not let a message choose for you.",
    },
    {
      question: "The countdown is running. What will happen at zero?",
      message: {
        kind: "screen",
        look: "alarm",
        title: "Your files will be deleted in 4 minutes 59",
        lines: ["Call support to stop everything: 01 99 00 84 13"],
      },
      choices: [
        { text: "My files will be deleted", isCorrect: false },
        { text: "Nothing at all", isCorrect: true },
      ],
      explanation: "This countdown is just a drawing on the page. It is there to frighten you.",
    },
    {
      question: "You let a stranger use your computer from a distance. What do you do?",
      choices: [
        { text: "I let them finish, to be polite", isCorrect: false },
        { text: "I cut off the internet and turn off the computer", isCorrect: true },
      ],
      explanation: "Then call your bank and change your passwords from another device. Have the computer checked by someone you trust.",
    },
    {
      question: "A stranger calls: “Your computer has a virus.” How do they know?",
      choices: [
        { text: "They do not know, they are lying", isCorrect: true },
        { text: "They watch over computers to protect us", isCorrect: false },
      ],
      explanation: "Nobody calls people at random about a virus. Hang up.",
    },
  ],
  "faux-site-de-vente": [
    {
      question: "What should alert you?",
      message: {
        kind: "screen",
        look: "page",
        address: "appliances-flash-sale…",
        title: "Washing machine: €89 instead of €599",
        lines: ["Only 2 left. Offer ends in 04:12."],
      },
      choices: [
        { text: "The price is too low and there is a countdown", isCorrect: true },
        { text: "Nothing, it is a flash sale", isCorrect: false },
      ],
      explanation: "A very low price attracts you, and the countdown stops you from thinking. Together, they are a strong sign.",
    },
    {
      question: "A small padlock appears next to the website address. What does it mean?",
      choices: [
        { text: "The seller is honest", isCorrect: false },
        { text: "The connection is protected, nothing more", isCorrect: true },
        { text: "The State has checked the website", isCorrect: false },
      ],
      explanation: "Fake websites have a padlock too. It says nothing about the seller.",
    },
    {
      question: "You do not know this shop. How do you check it?",
      choices: [
        { text: "I read the reviews on its website", isCorrect: false },
        { text: "I order something small to see", isCorrect: false },
        { text: "I look up its name with the word “scam”", isCorrect: true },
      ],
      explanation: "The reviews on the website can be made up. And even a small purchase gives away your card number.",
    },
    {
      question: "Where can you find the seller’s name and address?",
      choices: [
        { text: "In the legal notice, often at the bottom of the website", isCorrect: true },
        { text: "In the customers’ comments", isCorrect: false },
      ],
      explanation: "If you find no company, no address and no phone number, do not buy.",
    },
    {
      question: "The seller wants to be paid by bank transfer. What do you do?",
      choices: [
        { text: "I accept if the price goes down again", isCorrect: false },
        { text: "I leave the website without paying", isCorrect: true },
      ],
      explanation: "A transfer is very hard to get back. That is why the scammer prefers it.",
    },
    {
      question: "You have paid, nothing arrives, and the website no longer answers. What do you do?",
      choices: [
        { text: "I wait a few more months", isCorrect: false },
        { text: "I call my bank and file a complaint", isCorrect: true },
        { text: "I order a second time", isCorrect: false },
      ],
      explanation: "Keep the order, the e-mails and the website address. In France, a complaint about a fake shop can be filed online, with THESEE.",
    },
  ],
  "faux-concours": [
    {
      question: "A famous cook writes to you: you have won. There is €2 of delivery to pay. What do you do?",
      choices: [
        { text: "I pay, €2 is nothing", isCorrect: false },
        { text: "I close, and I go to their real account", isCorrect: true },
        { text: "I reply to say thank you", isCorrect: false },
      ],
      explanation: "The small sum is there to get your card. You never pay for a gift.",
    },
    {
      question: "In his videos, Paul gives the name of his account: “jardin_de_paul…”. Which one is right?",
      choices: [
        { text: "“jardin_de_paul_winners…”", isCorrect: false },
        { text: "“jardin.de.paul…”", isCorrect: false },
        { text: "“jardin_de_paul…”", isCorrect: true },
      ],
      explanation: "An extra word, or a dot instead of the underscore: it is no longer the same account.",
    },
    {
      question: "Which detail shows that this is a trap?",
      message: {
        kind: "sms",
        app: "social",
        sender: "Supermarket, gift department",
        lines: ["You have won €150 of groceries.", "Send us the code you are about to receive by text."],
      },
      choices: [
        { text: "They ask for a code", isCorrect: true },
        { text: "The gift comes from a shop", isCorrect: false },
        { text: "The message is short", isCorrect: false },
      ],
      explanation: "A code opens an account or approves a payment. It is never used to receive a gift.",
    },
    {
      question: "On which apps does this trap exist?",
      choices: [
        { text: "Only on Instagram", isCorrect: false },
        { text: "On all of them, even messaging apps", isCorrect: true },
        { text: "Only on those used by young people", isCorrect: false },
      ],
      explanation: "The message changes place, not method. Your good habits work everywhere.",
    },
    {
      question: "You gave your card for a fake prize draw. What should you do first?",
      choices: [
        { text: "Wait and see if any money is taken", isCorrect: false },
        { text: "Write to the fake account to complain", isCorrect: false },
        { text: "Call my bank to block the card", isCorrect: true },
      ],
      explanation: "The sooner you call, the better. Then check your statements for several months: a subscription may be hiding there.",
    },
    {
      question: "A friend shares a draw: “€200 free, send it to ten friends”. What do you do?",
      choices: [
        { text: "I send it, you never know", isCorrect: false },
        { text: "I tell my friend that it is probably a fake", isCorrect: true },
      ],
      explanation: "Sharing is how the trap spreads. Your friend meant well: tell them kindly.",
    },
  ],
  "arnaque-sentimentale": [
    {
      question: "Someone you met online can never make a video call. What do you think?",
      choices: [
        { text: "They are shy, it is nothing", isCorrect: false },
        { text: "It is a strong sign that they are lying", isCorrect: true },
      ],
      explanation: "One excuse can be true. Ten excuses in a row are a sign.",
    },
    {
      question: "They ask you for €600 for a plane ticket. What do you do?",
      choices: [
        { text: "I send nothing and talk to someone", isCorrect: true },
        { text: "I send half of it", isCorrect: false },
        { text: "I buy gift cards instead", isCorrect: false },
      ],
      explanation: "Never send money to someone you have not met.",
    },
    {
      question: "You have already sent money. Who did something wrong?",
      choices: [
        { text: "Me, I should have been careful", isCorrect: false },
        { text: "The scammer, lying is their job", isCorrect: true },
      ],
      explanation: "There is nothing to be ashamed of. Talking about it is the best way to stop the scam.",
    },
    {
      question: "Why should you not send this photo?",
      message: {
        kind: "sms",
        sender: "Elena (met online ten days ago)",
        lines: ["You are the love of my life, I want to come and see you.", "Send me a photo of your identity card, so I can prepare my trip."],
      },
      choices: [
        { text: "Because I do not like that picture", isCorrect: false },
        { text: "Because it can be used to steal my identity", isCorrect: true },
      ],
      explanation: "With your identity card, a scammer can pretend to be you, for example to open an account.",
    },
    {
      question: "They ask you to receive money on your account, then send it to someone. What do you do?",
      choices: [
        { text: "I accept, it is not my money", isCorrect: false },
        { text: "I refuse", isCorrect: true },
      ],
      explanation: "This money may come from other victims. Letting it pass through your account can get you into serious trouble.",
    },
    {
      question: "A video call has finally taken place. Can you send money?",
      choices: [
        { text: "Yes, now I know who it is", isCorrect: false },
        { text: "No, the rule stays the same", isCorrect: true },
      ],
      explanation: "A video can be faked. Until you have met in real life, send nothing.",
    },
  ],
  "faux-placement": [
    {
      question: "Someone famous recommends this investment. What do you think?",
      message: {
        kind: "screen",
        look: "page",
        address: "earn-with-cryptos…",
        title: "“This investment changed my life”",
        lines: ["A famous presenter reveals the secret: €250 to start, then €4,000 a month, guaranteed."],
      },
      choices: [
        { text: "If they say so, it is serious", isCorrect: false },
        { text: "Their picture has probably been stolen", isCorrect: true },
      ],
      explanation: "Scammers make false articles and false videos with well-known people.",
    },
    {
      question: "“A large gain, guaranteed and without risk.” Is it possible?",
      choices: [
        { text: "Yes, with a good adviser", isCorrect: false },
        { text: "No, it does not exist", isCorrect: true },
      ],
      explanation: "The more an investment can earn, the riskier it is. Whoever says otherwise is lying.",
    },
    {
      question: "They let you take out €50 of your gains. What does it prove?",
      choices: [
        { text: "Nothing, they want me to invest more", isCorrect: true },
        { text: "That the investment is serious", isCorrect: false },
      ],
      explanation: "It is a well-known trap: they give back a small sum to get a large one.",
    },
    {
      question: "What do you do?",
      message: {
        kind: "sms",
        sender: "Customer service (investment)",
        lines: ["Your withdrawal of €9,400 is ready.", "First pay the €940 tax to release it."],
      },
      choices: [
        { text: "I pay the tax, since I will get much more back", isCorrect: false },
        { text: "I offer to pay half of it", isCorrect: false },
        { text: "I pay nothing and I file a complaint", isCorrect: true },
      ],
      explanation: "You do not pay to get your own money back. After this tax, there would be another one.",
    },
    {
      question: "You have lost money. A “lawyer” promises to recover it if you pay €500. What do you do?",
      choices: [
        { text: "I pay, it is my last chance", isCorrect: false },
        { text: "I hang up, it is a second scam", isCorrect: true },
      ],
      explanation: "Neither your bank nor the AMF, the French authority, will ever call you out of the blue to recover lost money.",
    },
    {
      question: "The company is not on the AMF’s blacklist. Can you trust it?",
      choices: [
        { text: "Yes, it has been checked", isCorrect: false },
        { text: "No, the blacklist is never complete", isCorrect: true },
      ],
      explanation: "New scams appear all the time. Look at the list of authorised companies instead, on the AMF website.",
    },
  ],
  "arnaque-cpf": [
    {
      question: "Can this be true?",
      message: {
        kind: "call",
        caller: "Unknown number: 06 39 98 90 47",
        turns: [
          { speaker: "caller", text: "Your training rights will be deleted on Friday. You have to sign up today." },
        ],
      },
      choices: [
        { text: "Yes, I must be quick", isCorrect: false },
        { text: "No, my rights last throughout my working life", isCorrect: true },
      ],
      explanation: "Your rights do not disappear on a given date. The rush is made up.",
    },
    {
      question: "What can the money in a CPF be used for?",
      choices: [
        { text: "Whatever I want, it is mine", isCorrect: false },
        { text: "Only for training", isCorrect: true },
        { text: "A present for someone close", isCorrect: false },
      ],
      explanation: "You can neither withdraw it nor give it away. Whoever offers you that is lying.",
    },
    {
      question: "Someone on the phone asks for your social security number. What do you do?",
      choices: [
        { text: "I give it, it is not a password", isCorrect: false },
        { text: "I refuse and hang up", isCorrect: true },
      ],
      explanation: "This number is used to create a training account. With it, the scammer can act in your place.",
    },
    {
      question: "A company you do not know calls you about your CPF. Is it allowed to?",
      choices: [
        { text: "No, these sales calls are illegal", isCorrect: true },
        { text: "Yes, if it is polite", isCorrect: false },
      ],
      explanation: "French law has banned them since December 2022, except about a course you are already taking with that company.",
    },
    {
      question: "How can you see your real rights?",
      message: {
        kind: "sms",
        sender: "06 39 98 61 15",
        lines: ["Training account: €2,340 available. Choose your gift before Sunday: my-training-rights…"],
      },
      choices: [
        { text: "I tap the link", isCorrect: false },
        { text: "I reply YES", isCorrect: false },
        { text: "I type moncompteformation.gouv.fr myself", isCorrect: true },
      ],
      explanation: "It is the only official website. Its address does end with .gouv.fr.",
    },
    {
      question: "A course appears in your account without your agreement. What do you do?",
      choices: [
        { text: "I wait until the course is over", isCorrect: false },
        { text: "I tell Mon Compte Formation and change my password", isCorrect: true },
      ],
      explanation: "The faster you react, the easier it is to cancel.",
    },
  ],
};
