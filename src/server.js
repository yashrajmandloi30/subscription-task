require('dotenv').config();
const app = require('./app');
const initDatabase = require('./config/initDatabase');

const PORT = process.env.PORT || 3000;

const startServer = async()=>{
    try{
        await initDatabase();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            });
    }catch(error){
   console.log("server error"  , error.message

   )
    }
}

startServer();
   
