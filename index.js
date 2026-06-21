// 1. ดึงโค้ดจาก Library มาใช้ (เช็กตรงนี้! ต้องมีบรรทัดของ cors ด้วยครับ)
const express = require('express')
const cors = require('cors') 

// 2. สร้าง App Server ของเรา
const app = express()

// 3. เปิดใช้งาน CORS ให้ฝั่ง Frontend ดึงข้อมูลได้
app.use(cors()) 

// 4. สร้าง API
app.get('/', (req, res) => {
    res.json({
        "message": "Hello World"
    })
})

// 5. เปิด Server ใน Port ที่กำหนด
app.listen(3000, () => {
    console.log("Server starts successfully at port 3000")
})