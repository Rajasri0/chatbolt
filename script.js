const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

const botReplies = {
"hi":"Hello! How can I help you?",
"hello":"Hi there!",
"how are you":"I'm doing great 😊",
"ai":"AI means Artificial Intelligence.",
"job":"Improve skills like JavaScript, Python, or Web Development.",
"bca":"BCA students can become developers, testers, or data analysts.",
"bye":"Goodbye! Have a nice day."
};

const randomReplies = [
"That's interesting 🤔",
"Can you explain more?",
"I'm still learning.",
"Good question!",
"I'll try to learn that."
];

const botQuestions = [
"What do you want to learn today?",
"Are you a student?",
"Do you want to know about AI?",
"Do you need help with jobs?",
"What course are you studying?"
];

function addMessage(message,className){

const msg=document.createElement("div");
msg.classList.add("message",className);
msg.textContent=message;

chatBox.appendChild(msg);

chatBox.scrollTop=chatBox.scrollHeight;

}

function getBotReply(userMessage){

userMessage=userMessage.toLowerCase();

for(let key in botReplies){

if(userMessage.includes(key)){

return botReplies[key];

}

}

return randomReplies[Math.floor(Math.random()*randomReplies.length)];

}

function askRandomQuestion(){

const question=botQuestions[Math.floor(Math.random()*botQuestions.length)];

addMessage(question,"bot");

}

sendBtn.addEventListener("click",()=>{

const message=userInput.value.trim();

if(message==="") return;

addMessage(message,"user");

const reply=getBotReply(message);

setTimeout(()=>{

addMessage(reply,"bot");

},500);

setTimeout(()=>{

askRandomQuestion();

},1200);

userInput.value="";

});

window.onload=function(){

addMessage("Hello! I'm your chatbot 🤖","bot");

setTimeout(()=>{

askRandomQuestion();

},1000);

};