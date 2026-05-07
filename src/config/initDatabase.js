const db = require('./db');

const initDatabase = async () => {
    try {
     
        await db.query(`
            CREATE TABLE IF NOT EXISTS Users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
              await db.query(`
            CREATE TABLE IF NOT EXISTS Plans (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(255) NOT NULL,
                monthlyQuota INT NOT NULL,
                extraChargePerUnit DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
      

        await db.query(`
            CREATE TABLE IF NOT EXISTS Subscriptions (
                id INT PRIMARY KEY AUTO_INCREMENT,
                userId INT NOT NULL,
                planId INT NOT NULL,
                startDate DATE NOT NULL,
                isActive BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
                FOREIGN KEY (planId) REFERENCES Plans(id) ON DELETE CASCADE
            )
        `);
        

        await db.query(`
            CREATE TABLE IF NOT EXISTS UsageRecords (
                id INT PRIMARY KEY AUTO_INCREMENT,
                userId INT NOT NULL,
                action VARCHAR(255) NOT NULL,
                usedUnits INT NOT NULL,
                createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
            )
        `);
        

        const [users] = await db.query('SELECT COUNT(*) as count FROM Users');
        if (users[0].count === 0) {
            await db.query("INSERT INTO Users (name) VALUES ('John Doe'), ('Jane Smith')");
           
        }

        const [plans] = await db.query('SELECT COUNT(*) as count FROM Plans');
        if (plans[0].count === 0) {
            await db.query(`
                INSERT INTO Plans (name, monthlyQuota, extraChargePerUnit) VALUES 
                ('Basic', 100, 0.50),
                ('Pro', 500, 0.30),
                ('Enterprise', 2000, 0.10)
            `);
           
        }

        const [subscriptions] = await db.query('SELECT COUNT(*) as count FROM Subscriptions');
        if (subscriptions[0].count === 0) {
            await db.query(`
                INSERT INTO Subscriptions (userId, planId, startDate, isActive) VALUES 
                (1, 1, CURDATE(), TRUE),
                (2, 2, CURDATE(), TRUE)
            `);
            console.log('✓ Sample subscriptions inserted');
        }

        console.log(' Database initialization completed successfully');
    } catch (error) {
        console.error(' Database initialization error:', error.message);
        throw error;
    }
};

module.exports = initDatabase;