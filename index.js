const express = require("express");
const app = express();

// Data dummy
let books = [];
let orders = [];
let bookId = 1;
let orderId = 1;

// Tambah Buku
app.get("/addbook", (req, res) => {
    const { title, author, stock } = req.query;

    if (!title || !author || !stock) {
        return res.send({ message: "Parameter title, author, stock wajib diisi!" });
    }

    const newBook = { 
        id: bookId++, 
        title, 
        author, 
        stock: Number(stock) 
    };

    books.push(newBook);

    res.send({
        message: "Buku berhasil ditambahkan",
        data: newBook
    });
});

// Lihat semua buku
app.get("/books", (req, res) => {
    res.send(books);
});

// Update stok
app.get("/updatestock", (req, res) => {
    const { id, stock } = req.query;

    const book = books.find(b => b.id == id);
    if (!book) return res.send({ message: "Buku tidak ditemukan" });

    book.stock = Number(stock);

    res.send({
        message: "Stok buku diperbarui",
        data: book
    });
});

// Buat pesanan
app.get("/order", (req, res) => {
    const { book_id, qty } = req.query;

    const qtyNum = Number(qty);

    if (qtyNum <= 0) return res.send({ message: "Qty harus > 0" });

    const book = books.find(b => b.id == book_id);
    if (!book) return res.send({ message: "Buku tidak ditemukan" });

    if (book.stock < qtyNum) return res.send({ message: "Stok tidak cukup" });

    const newOrder = {
        id: orderId++,
        book_id: Number(book_id),
        qty: qtyNum,
        status: "pending"
    };

    orders.push(newOrder);

    res.send({
        message: "Pesanan dibuat",
        data: newOrder
    });
});

// Konfirmasi pesanan
app.get("/confirm", (req, res) => {
    const { id } = req.query;

    const order = orders.find(o => o.id == id);
    if (!order) return res.send({ message: "Order tidak ditemukan" });

    const book = books.find(b => b.id == order.book_id);
    if (!book) return res.send({ message: "Buku tidak ditemukan" });

    if (book.stock < order.qty) 
        return res.send({ message: "Stok tidak cukup untuk konfirmasi" });

    book.stock -= order.qty;
    order.status = "confirmed";

    res.send({
        message: "Pesanan dikonfirmasi",
        data: order
    });
});

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
