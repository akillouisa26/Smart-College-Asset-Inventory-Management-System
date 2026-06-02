const express = require('express');
const router = express.Router();

const Asset = require('../models/Asset');


// GET all assets
router.get('/', async (req, res) => {

    try {

        const assets = await Asset.find();

        res.json(assets);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// POST asset
router.post('/', async (req, res) => {

    try {

        const asset = new Asset(req.body);

        const savedAsset = await asset.save();

        res.status(201).json(savedAsset);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});


// DELETE asset
router.delete('/:id', async (req, res) => {

    try {

        await Asset.findByIdAndDelete(req.params.id);

        res.json({
            message: 'Asset Deleted'
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;