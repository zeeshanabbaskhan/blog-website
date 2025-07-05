require('dotenv').config();

const express = require('express')
const path = require('path')
const mongoose = require('mongoose')
const userstaticroutes = require('./staticroutes/user')
const pagesstaticroutes = require('./staticroutes/pages')
const userroute = require('./routes/user')
const blogroute = require('./routes/blog')
const { checkauth } = require('./middlewares/auth')
const cookieParser = require('cookie-parser')
mongoose.connect(process.env.MONGOURL).then(() => {
  console.log('Connected to MongoDB')
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err)
})
const app = express()
const port = process.env.PORT;

app.set('view engine', 'ejs')
app.set('views', path.resolve('views'))
app.use('/public', express.static(path.resolve('public')))

app.use(express.json())
app.use(express.urlencoded())
app.use(cookieParser())
app.use(checkauth)

// ...existing code...

app.listen(port, () => console.log(`Example app listening on port ${port}!`))


app.use('/', userstaticroutes)
app.use('/', pagesstaticroutes)
app.use('/user', userroute)
app.use('/blog', blogroute)
