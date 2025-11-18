// bot.js

const imvu = require('imvu-bot'); // IMVU bot library, make sure installed via npm
const config = {
    username: "dezler", // apna IMVU username
    password: "7573@Anubhav", // apna IMVU password
    roomId: " 349372956-68",         // jis room me bot chalega
    welcomeMessage: "Welcome to the room! 😊" // Auto welcome message
};

// Create a new bot instance
const bot = new imvu.Bot(config.username, config.password);

// Login to IMVU
bot.login().then(() => {
    console.log("Bot logged in successfully!");
    
    // Join the room
    bot.joinRoom(config.roomId).then(() => {
        console.log(`Joined room: ${config.roomId}`);
    });
});

// Listen for users joining the room
bot.on("userJoined", (user) => {
    console.log(`${user.name} joined the room`);
    
    // Send welcome message
    bot.sendMessage(user.id, config.welcomeMessage);
});

// Optional: handle errors
bot.on("error", (err) => {
    console.error("Bot error:", err);
});
