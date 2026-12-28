
const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "../data/users.json");

const readUsers = () => {
    try {
        if (!fs.existsSync(usersFile)) {
            fs.writeFileSync(usersFile, "[]");
        }

        return JSON.parse(fs.readFileSync(usersFile, "utf8"));
    } catch (error) {
        console.error("Error reading users:", error.message);
        return [];
    }
};

const saveUsers = (users) => {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

module.exports = {
    findByEmail(email) {
        return readUsers().find(
            user => user.email === email.toLowerCase()
        );
    },

    findById(id) {
        return readUsers().find(user => user.id === id);
    },

    create(user) {
        const users = readUsers();
        users.push(user);
        saveUsers(users);
        return user;
    }
};
