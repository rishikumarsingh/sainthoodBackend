require('dotenv').config();
const Notification = require("../models/NotificationModel");
const Contact = require("../models/ContactModel");


module.exports = {

    // ================= Notification =================


    // ✅ Create notification
    async createNotification(req, res) {
        try {
            const { message } = req.body;
            if (!message) {
                return res.status(400).json({
                    status: false,
                    message: "Please provide a message",
                });
            }

            const newNotification = new Notification({ message });
            await newNotification.save();

            return res.status(200).json({
                status: true,
                message: "Notification saved successfully",
                notification: newNotification
            });

        } catch (error) {
            console.error("Notification Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Save error",
                error: error.message,
            });
        }
    },

    // ✅ Get all notifications
    async getAllNotifications(req, res) {
        try {
            const notifications = await Notification.find().sort({ createdAt: -1 });

            return res.status(200).json({
                status: true,
                message: "Notifications fetched successfully",
                data: notifications
            });

        } catch (error) {
            console.error("Fetch Notifications Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Fetch error",
                error: error.message,
            });
        }
    },

    // ✅ Delete notification by ID
    async deleteNotification(req, res) {
        try {
            const { id } = req.params;

            const notification = await Notification.findById(id);
            if (!notification) {
                return res.status(404).json({
                    status: false,
                    message: "Notification not found"
                });
            }

            await Notification.findByIdAndDelete(id);

            return res.status(200).json({
                status: true,
                message: "Notification deleted successfully 🗑️"
            });

        } catch (error) {
            console.error("Delete Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Delete error",
                error: error.message,
            });
        }
    },

    // ================= Contact =================


    // ✅ Create contact
    async createContact(req, res) {
        try {
            const { firstname, lastname, email, contact } = req.body;
            if (!firstname || !lastname || !email || !contact) {
                return res.status(400).json({
                    status: false,
                    message: "Please provide all required fields",
                });
            }

            const newContact = new Contact({ firstname, lastname, email, contact });
            await newContact.save();

            return res.status(200).json({
                status: true,
                message: "Contact saved successfully",
                contact: newContact
            });

        } catch (error) {
            console.error("Contact Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Save error",
                error: error.message,
            });
        }
    },

    // Get all contacts
    async getAllContacts(req, res) {
        try {
            const contacts = await Contact.find().sort({ createdAt: -1 });

            return res.status(200).json({
                status: true,
                data: contacts
            });

        } catch (error) {
            console.error("Get Contacts Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Error fetching contacts",
                error: error.message
            });
        }
    },

    // ✅ Delete contact by ID
    async deleteContact(req, res) {
        try {
            const { id } = req.params;

            const contact = await Contact.findById(id);
            if (!contact) {
                return res.status(404).json({
                    status: false,
                    message: "Contact not found"
                });
            }

            await Contact.findByIdAndDelete(id);

            return res.status(200).json({
                status: true,
                message: "Contact deleted successfully 🗑️"
            });

        } catch (error) {
            console.error("Delete Contact Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Delete error",
                error: error.message
            });
        }
    }

};
