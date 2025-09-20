const Sweet = require('../models/Sweet');

exports.listSweets = async (req, res) => {
  try {
    const sweets = await Sweet.find().sort({ createdAt: -1 });
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.searchSweets = async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const query = {};
    if (name) query.name = { $regex: name, $options: 'i' };
    if (category) query.category = { $regex: category, $options: 'i' };
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);

    const sweets = await Sweet.find(query).sort({ createdAt: -1 });
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createSweet = async (req, res) => {
  try {
    const { name, category, price, quantity, description } = req.body;
    if (!name || !category || price == null || quantity == null) return res.status(400).json({ message: 'Missing fields' });
    const sweet = await Sweet.create({ name, category, price, quantity, description });
    res.status(201).json(sweet);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateSweet = async (req, res) => {
  try {
    const id = req.params.id;
    const sweet = await Sweet.findByIdAndUpdate(id, req.body, { new: true });
    if (!sweet) return res.status(404).json({ message: 'Not found' });
    res.json(sweet);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteSweet = async (req, res) => {
  try {
    const id = req.params.id;
    const sweet = await Sweet.findByIdAndDelete(id);
    if (!sweet) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.purchaseSweet = async (req, res) => {
  try {
    const id = req.params.id;
    const { quantity = 1 } = req.body;
    const sweet = await Sweet.findById(id);
    if (!sweet) return res.status(404).json({ message: 'Not found' });
    if (sweet.quantity < quantity) return res.status(400).json({ message: 'Insufficient stock' });
    sweet.quantity -= Number(quantity);
    await sweet.save();
    res.json({ message: 'Purchase successful', sweet });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.restockSweet = async (req, res) => {
  try {
    const id = req.params.id;
    const { quantity } = req.body;
    if (!quantity) return res.status(400).json({ message: 'Quantity required' });
    const sweet = await Sweet.findById(id);
    if (!sweet) return res.status(404).json({ message: 'Not found' });
    sweet.quantity += Number(quantity);
    await sweet.save();
    res.json({ message: 'Restocked', sweet });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
