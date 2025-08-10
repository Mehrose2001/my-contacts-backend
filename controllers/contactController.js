const asyncHandler = require("express-async-handler")
const Contact = require("../models/contactModels")
//;description Get All conatcts
// routes GET/api/contacts
// @access public
const getContacts = asyncHandler(async (req, res) => {
    const contact = await Contact.find();
    res.status(200).json(contact);

});

//description Create All conatacts
// routes GET/api/contacts
// @access public
const createContact = asyncHandler (async (req, res) => {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        res.status(400);
        throw new Error("All Fields are mandatory !");
    } 
    const contact = await Contact.create({
        name,
        email,
        phone
    })
    res.status(201).json({message: "Create all contacts"})
});

//description Get conatact
// routes GET/api/contacts
// @access public
const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not fount");
    }
    res.status(200).json(contact);

});
//description Put All conatcts
// routes GET/api/contacts
// @access public
const updateContact = asyncHandler( async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not fount");
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.status(200).json(updatedContact)
});
//description Delete All conatcts
// routes GET/api/contacts
// @access public
const deleteContact = asyncHandler (async (req, res) => {
     const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not fount");
    }
    // await Contact.remove();
    res.status(200).json(contact)
});

module.exports = { getContacts, createContact, updateContact, getContact, deleteContact };