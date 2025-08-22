const mongoose = require('mongoose')
const URI = 'mongodb://localhost:27017/Students_db'

mongoose.connect(URI)
    .then(() => {
        console.log("Database Connected Successfully....");
    })
    .catch((err) => {
        console.log("Error Occured " + err);
    })

module.exports = mongoose