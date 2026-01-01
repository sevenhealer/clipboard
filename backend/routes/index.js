const express = require('express')
const fs = require('fs')
const path = require('path')
const multer = require('multer')

const router = express.Router()
router.use(express.json())



const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if()
    }
})

router.get('/texts', (req, res) => {

})

router.get('/photos', (req, res) => {

})

router.get('videos', (req, res) => {

})

router.get('/documents', (req, res) => {

})

router.post('/texts', (req, res) => {
    const 
})

router.post('/photos', (req, res) => {

})

router.post('videos', (req, res) => {

})

router.post('/documents', (req, res) => {

})

module.exports = router