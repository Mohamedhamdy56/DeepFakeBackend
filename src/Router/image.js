const express = require('express');
const multer = require('multer');
const fs = require('fs');
const FormData = require('form-data');
const Image = require('../models/image');
const auth = require('../middleware/auth');
const axios = require('axios');
const streamifier = require('streamifier');

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage() });
router.post('/upload', auth ,upload.single('image'), async (req, res) => {
    try {
        console.log(req.file)
        if (!req.file) {
            return res.status(400).send({ message: 'No file uploaded' });
        }
        const formData = new FormData();
        const bufferStream = streamifier.createReadStream(req.file.buffer);
        formData.append('data', bufferStream, {
            filename: req.file.originalname,
            contentType: req.file.mimetype,
        });
        const fastApiResponse = await axios.post('http://127.0.0.1:8000/uploadfile', formData,);
        const newImage = new Image ({
            name: req.file.originalname,
            data: req.file.buffer,
            contentType: req.file.mimetype,
            owner : req.user._id,
            detect: fastApiResponse.data
        });
        await newImage.save();
        res.send({massage: 'Image uploaded and saved to the database!', detect:fastApiResponse.data});
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving image');
    }
});

router.get('/image/:id',auth, async (req, res) => {
    try {
        const image = await Image.findOne({_id: req.params.id, owner:req.user._id});
        if (!image) return res.status(404).send('Image not found');

        res.set('Content-Type', image.contentType);
        res.send(image);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error retrieving image');
    }
});

router.get('/img',auth, async(req,res)=>{
   try{
        await req.user.populate('images')
        console.log(req.user.images)
        var list = []
        req.user.images.map((image)=>{
            var i = 0;
            res.set('Content-Type', image.contentType)
            list[i] = image
            i++
        })
        res.status(200).send(list)
    }catch(error){
        res.status(404).send(error)
   }
})

module.exports = router