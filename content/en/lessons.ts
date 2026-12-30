import type { LessonQuestion } from "../types.ts";

/** Three questions for each scam. The key is the address of the scam page. */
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
      question: "Your bank's real number appears on the screen. Is that proof?",
      choices: [
        { text: "Yes, the number displayed is always true", isCorrect: false },
        { text: "No, the number displayed can be faked", isCorrect: true },
      ],
      explanation: "Scammers know how to display a bank's number. The only safe way is to call back yourself.",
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
  ],
  "faux-proche": [
    {
      question: "“Mum, it's me, I have a new number.” What is the first thing to do?",
      choices: [
        { text: "Save the new number", isCorrect: false },
        { text: "Call my child on their old number", isCorrect: true },
        { text: "Ask how much they need", isCorrect: false },
      ],
      explanation: "If they answer on their usual number, the message was fake. You know within a minute.",
    },
    {
      question: "The voice sounds like your daughter's. Is it really her?",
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
      question: "You receive a text about a fine. How do you check?",
      choices: [
        { text: "I tap the link to see the amount", isCorrect: false },
        { text: "I reply to the text to ask", isCorrect: false },
        { text: "I type amendes.gouv.fr myself", isCorrect: true },
      ],
      explanation: "By typing the address yourself, you are sure to reach the real website.",
    },
    {
      question: "In France, where do you forward a suspicious text?",
      choices: [
        { text: "To 33700", isCorrect: true },
        { text: "To the sender of the text", isCorrect: false },
      ],
      explanation: "33700 is the French number for reporting unwanted texts and calls.",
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
  ],
};
