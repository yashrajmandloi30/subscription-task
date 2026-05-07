
CREATE DATABASE IF NOT EXISTS subscription_billing;
USE subscription_billing;


CREATE TABLE IF NOT EXISTS Users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS Plans (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    monthlyQuota INT NOT NULL,
    extraChargePerUnit DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS Subscriptions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    userId INT NOT NULL,
    planId INT NOT NULL,
    startDate DATE NOT NULL,
    isActive BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE,
    FOREIGN KEY (planId) REFERENCES Plans(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS UsageRecords (
    id INT PRIMARY KEY AUTO_INCREMENT,
    userId INT NOT NULL,
    action VARCHAR(255) NOT NULL,
    usedUnits INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
);

INSERT IGNORE INTO Users (id, name) VALUES (1, 'John Doe'), (2, 'Jane Smith');

INSERT IGNORE INTO Plans (id, name, monthlyQuota, extraChargePerUnit) VALUES 
(1, 'Basic', 100, 0.50),
(2, 'Pro', 500, 0.30),
(3, 'Enterprise', 2000, 0.10);

INSERT IGNORE INTO Subscriptions (userId, planId, startDate, isActive) VALUES 
(1, 1, '2024-01-01', TRUE),
(2, 2, '2024-01-01', TRUE);

INSERT IGNORE INTO UsageRecords (userId, action, usedUnits) VALUES 
(1, 'API Call', 25),
(1, 'Storage Used', 10),
(2, 'API Call', 50),
(2, 'Data Transfer', 30);