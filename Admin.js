require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");

async function createAdmins() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const admins = [
            {
                name: "Ajaj Shaikh",
                email: "ajajs1759@gmail.com",
                password: "1759"
            },
            {
                name: "Sadaf Shaikh",
                email: "shaikhsadaf2620@gmail.com",
                password: "4321"
            }
        ];

        for (const admin of admins) {

            const hashedPassword = await bcrypt.hash(admin.password, 10);

            await User.findOneAndUpdate(
                { email: admin.email },
                {
                    name: admin.name,
                    email: admin.email,
                    password: hashedPassword,
                    role: "admin"
                },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );

            console.log(admin.email + " admin account created!");
        }

        console.log("Both admin accounts are ready!");

    } catch (error) {
        console.log("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmins();