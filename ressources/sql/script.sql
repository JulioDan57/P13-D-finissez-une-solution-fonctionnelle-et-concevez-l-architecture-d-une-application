-- Script SQL pour créer les tables du projet YourCarYourWay

-- ========================
-- Table: User
-- ========================
CREATE TABLE user (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ========================
-- Table: Role
-- ========================
CREATE TABLE role (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20) NOT NULL UNIQUE
);

-- ========================
-- Table: UserRole
-- ========================
CREATE TABLE user_role (
    user_id BIGINT,
    role_id BIGINT,

    PRIMARY KEY (user_id, role_id),

    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES role(id) ON DELETE CASCADE
);

-- ========================
-- Table: Agency
-- ========================
CREATE TABLE agency (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL
);

-- ========================
-- Table: VehicleCategory
-- ========================
CREATE TABLE vehicle_category (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    acriss_code VARCHAR(10) NOT NULL UNIQUE,
    label VARCHAR(100) NOT NULL,
    transmission VARCHAR(50),
    fuel_type VARCHAR(50),
    air_conditioning BOOLEAN
);

-- ========================
-- Table: Vehicle
-- ========================
CREATE TABLE vehicle (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    license_plate VARCHAR(50) NOT NULL UNIQUE,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    status VARCHAR(50),
    agency_id BIGINT,
    vehicle_category_id BIGINT,
    FOREIGN KEY (agency_id) REFERENCES agency(id),
    FOREIGN KEY (vehicle_category_id)
    REFERENCES vehicle_category(id)
);

-- ========================
-- Table: RentalOffer
-- ========================
CREATE TABLE rental_offer (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    departure_agency_id BIGINT NOT NULL,
    return_agency_id BIGINT NOT NULL,
    vehicle_category_id BIGINT NOT NULL,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    price DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (departure_agency_id)
        REFERENCES agency(id),

    FOREIGN KEY (return_agency_id)
        REFERENCES agency(id),

    FOREIGN KEY (vehicle_category_id)
        REFERENCES vehicle_category(id)
);

-- ========================
-- Table: Reservation
-- ========================
CREATE TABLE reservation (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    rental_offer_id BIGINT,
    status VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES user(id),

    FOREIGN KEY (rental_offer_id)
        REFERENCES rental_offer(id)
);

-- ========================
-- Table: Payment
-- ========================
CREATE TABLE payment (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    reservation_id BIGINT UNIQUE,
    amount DECIMAL(10,2),
    status VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (reservation_id)
        REFERENCES reservation(id)
);

-- ========================
-- Table: Message
-- ========================
CREATE TABLE message (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    sender_user_id BIGINT,
    receiver_user_id BIGINT,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (sender_user_id)
        REFERENCES user(id),

    FOREIGN KEY (receiver_user_id)
        REFERENCES user(id),

    INDEX idx_message_sender (sender_user_id),
    INDEX idx_message_receiver (receiver_user_id),
    INDEX idx_message_created (created_at)
);

-- ========================
-- Table: Notification
-- ========================
CREATE TABLE notification (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    type VARCHAR(100),
    content TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES user(id)
);






-- Insertion de données pour les tests

-- Roles
INSERT INTO role (name) VALUES 
('ROLE_USER'),
('ROLE_ADMIN'),
('ROLE_SUPPORT');



-- Utilisateurs
INSERT INTO user (email, password, first_name, last_name) VALUES
('lisa@test.com', '$2a$10$Wjxobgr0.83ay77rknzXFeEt2yjYk/1RUcHaYhwRlwvu0Ag7e0jQW', 'Lisa', 'Lane'),
('jhon@test.com', '$2a$10$SO6avbWv8FXBKwHX/bUuMee7yQkBlNbCfs9GqGT8OoTtADNWea43q', 'Jhon', 'Doe'),
('sandra@test.com', '$2a$10$.9Wu0yZbPe4X9uLITDdM8e63MeMaGd.wvxJu/igqFxhDTyv62b7wK', 'Sandra', 'Luna');
('pedro@test.com', '$2a$10$wTrMNpy7D2xuZGlwpy43zOhkC9jwJIyF.5Y/LXdLQq8uiZc10bQuC', 'Pedro', 'Fuentes');


-- attribition des roles
INSERT INTO user_role (user_id, role_id) VALUES
(1, 3), -- Lisa = ROLE_SUPPORT
(2, 1), -- Jhon = ROLE_USER
(3, 2), -- Sandra = ROLE_ADMIN
(4, 1); -- Pedro = ROLE_USER