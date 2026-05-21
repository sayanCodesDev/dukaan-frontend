import { atom } from "recoil";

export const slideBarOpen = atom({
    key: "slideBarOpen",
    default: false
})

export const transData = atom({
    key: "transData",
    default: [
        { orderId: "#281209", status: "Successful", transactionId: "TRX123456", refundData: "Today, 8:45 PM", orderAmount: "₹1125.00" },

        { orderId: "#281210", status: "Processing", transactionId: "TRX789012", refundData: "Tomorrow, 10:00 AM", orderAmount: "₹950.50" },

        { orderId: "#281211", status: "Successful", transactionId: "TRX345678", refundData: "Yesterday, 3:30 PM", orderAmount: "₹750.00" },

        { orderId: "#281212", status: "Successful", transactionId: "TRX901234", refundData: "Today, 11:20 AM", orderAmount: "₹2000.00" },

        { orderId: "#281213", status: "Processing", transactionId: "TRX567890", refundData: "Tomorrow, 9:00 AM", orderAmount: "₹1800.00" },

        { orderId: "#281214", status: "Processing", transactionId: "TRX098765", refundData: "Yesterday, 2:00 PM", orderAmount: "₹500.00" },

        { orderId: "#281215", status: "Successful", transactionId: "TRX456789", refundData: "Today, 10:30 AM", orderAmount: "₹3000.00" },

        { orderId: "#281216", status: "Processing", transactionId: "TRX987654", refundData: "Tomorrow, 11:30 AM", orderAmount: "₹1200.00" },

        { orderId: "#281217", status: "Processing", transactionId: "TRX654321", refundData: "Yesterday, 4:00 PM", orderAmount: "₹900.00" },

        { orderId: "#281218", status: "Successful", transactionId: "TRX234567", refundData: "Today, 9:45 AM", orderAmount: "₹1500.00" }
    ]
})
