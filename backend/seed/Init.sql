CREATE DATABASE IF NOT EXISTS viajedirecto;

USE viajedirecto;

-- =============================================
-- Tablas Principales
-- =============================================

-- Tabla users (unifica users + team_members)
CREATE TABLE IF NOT EXISTS users (
    userId INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    passwordHash VARCHAR(255) NOT NULL,
    role ENUM('user', 'team_member', 'admin') NOT NULL DEFAULT 'user',
    bio TEXT,
    imageUrl TEXT,
    linkedin VARCHAR(255),
    `order` INT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_active (active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla categories
CREATE TABLE IF NOT EXISTS categories (
    categoryId INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla tours
CREATE TABLE IF NOT EXISTS tours (
    tourId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    shortDescription TEXT NOT NULL,
    fullDescription TEXT NOT NULL,
    imageUrl VARCHAR(255) NOT NULL,
    adultPrice INT NOT NULL,
    childPrice INT NOT NULL,
    childAgeRange VARCHAR(255),
    reservationDeposit INT,
    currency VARCHAR(50) NOT NULL DEFAULT 'MXN',
    duration VARCHAR(255) NOT NULL,
    startDate DATE NOT NULL,
    endDate DATE NOT NULL,
    paymentDeadline DATE,
    location VARCHAR(255) NOT NULL,
    country VARCHAR(255) NOT NULL,
    categoryId INT,
    includes JSON,
    exclusions JSON,
    requirements JSON,
    accommodations JSON,
    activities JSON,
    meetingPoint VARCHAR(255),
    departureTime VARCHAR(255),
    cancellationPolicy TEXT,
    importantInfo TEXT,
    disclaimer TEXT,
    isPopular BOOLEAN NOT NULL DEFAULT FALSE,
    popularOrder INT,
    rating FLOAT,
    reviewCount INT DEFAULT 0,
    createdBy INT,
    updatedBy INT,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoryId) REFERENCES categories(categoryId) ON DELETE SET NULL,
    FOREIGN KEY (createdBy) REFERENCES users(userId) ON DELETE SET NULL,
    FOREIGN KEY (updatedBy) REFERENCES users(userId) ON DELETE SET NULL,
    INDEX idx_country (country),
    INDEX idx_isPopular (isPopular),
    INDEX idx_categoryId (categoryId),
    INDEX idx_startDate (startDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--TEXTO LARGOS EN IMAGENES
ALTER TABLE tours MODIFY imageUrl TEXT;

-- NUEVO DEL OTRO BRANCH: maxGroupSize
ALTER TABLE tours 
ADD COLUMN maxGroupSize INT AFTER duration;

-- Tabla tour_itineraries (días del itinerario)
CREATE TABLE IF NOT EXISTS tour_itineraries (
    itineraryId INT PRIMARY KEY AUTO_INCREMENT,
    tourId INT NOT NULL,
    dayNumber INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    activities TEXT,
    meals VARCHAR(255),
    accommodation VARCHAR(255),
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tourId) REFERENCES tours(tourId) ON DELETE CASCADE,
    INDEX idx_tourId (tourId),
    INDEX idx_dayNumber (dayNumber),
    UNIQUE KEY unique_tour_day (tourId, dayNumber)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla company_settings
CREATE TABLE IF NOT EXISTS company_settings (
    settingId INT PRIMARY KEY AUTO_INCREMENT,
    settingKey VARCHAR(100) NOT NULL UNIQUE,
    settingValue TEXT NOT NULL,
    description VARCHAR(255),
    category ENUM('payment', 'contact', 'general', 'social') NOT NULL DEFAULT 'general',
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_key (settingKey)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla payment_methods
CREATE TABLE IF NOT EXISTS payment_methods (
    paymentMethodId INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    type ENUM('bank', 'card', 'paypal', 'cash', 'other') NOT NULL,
    accountNumber VARCHAR(255),
    accountHolder VARCHAR(255),
    bankName VARCHAR(255),
    instructions TEXT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    `order` INT NOT NULL DEFAULT 0,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_active (active),
    INDEX idx_order (`order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla reviews
CREATE TABLE IF NOT EXISTS reviews (
    reviewId INT PRIMARY KEY AUTO_INCREMENT,
    tourId INT,
    userId INT,
    userLocation VARCHAR(255),
    userReviewsCount INT DEFAULT 1,
    rating INT NOT NULL,
    title VARCHAR(255),
    content TEXT NOT NULL,
    date DATE NOT NULL,
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    spontaneous BOOLEAN NOT NULL DEFAULT FALSE,
    helpful INT DEFAULT 0,
    notHelpful INT DEFAULT 0,
    adminReply TEXT,
    repliedAt DATETIME,
    repliedBy INT,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tourId) REFERENCES tours(tourId) ON DELETE SET NULL,
    FOREIGN KEY (userId) REFERENCES users(userId) ON DELETE SET NULL,
    FOREIGN KEY (repliedBy) REFERENCES users(userId) ON DELETE SET NULL,
    INDEX idx_tourId (tourId),
    INDEX idx_userId (userId),
    INDEX idx_rating (rating),
    INDEX idx_verified (verified)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla cards
CREATE TABLE IF NOT EXISTS cards (
    cardId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    imageUrl VARCHAR(255) NOT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla company_stats
CREATE TABLE IF NOT EXISTS company_stats (
    statId INT PRIMARY KEY AUTO_INCREMENT,
    value VARCHAR(255) NOT NULL,
    label VARCHAR(255) NOT NULL,
    `order` INT NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_active (active),
    INDEX idx_order (`order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla company_values
CREATE TABLE IF NOT EXISTS company_values (
    valueId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(255) NOT NULL,
    `order` INT NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_active (active),
    INDEX idx_order (`order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla about_sections
CREATE TABLE IF NOT EXISTS about_sections (
    sectionId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_active (active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla hero_sections
CREATE TABLE IF NOT EXISTS hero_sections (
    heroId INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    imageUrl VARCHAR(255) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_active (active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla admin_metrics
CREATE TABLE IF NOT EXISTS admin_metrics (
    metricId INT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL UNIQUE, 
    totalVisits INT NOT NULL DEFAULT 0,
    uniqueVisitors INT NOT NULL DEFAULT 0,
    whatsappClicks INT NOT NULL DEFAULT 0, 
    avgTimeSeconds FLOAT NOT NULL DEFAULT 0,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla admin_analytics
CREATE TABLE IF NOT EXISTS admin_analytics (
    analyticsId INT PRIMARY KEY AUTO_INCREMENT,
    totalVisits INT NOT NULL DEFAULT 0,
    uniqueVisitors INT NOT NULL DEFAULT 0,
    avgTimeSeconds FLOAT NOT NULL DEFAULT 0,
    mostVisitedTourName VARCHAR(255),
    mostVisitedTourViews INT DEFAULT 0,
    averageViewsPerTour FLOAT DEFAULT 0,
    whatsappClickRatePercent FLOAT DEFAULT 0,
    averageDwellPerTourSeconds FLOAT DEFAULT 0,
    leastVisitedTours JSON,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla visit_events
CREATE TABLE IF NOT EXISTS visit_events (
    eventId INT PRIMARY KEY AUTO_INCREMENT,
    type ENUM('page_visit', 'whatsapp_click') NOT NULL,
    sessionId VARCHAR(255) NOT NULL,
    userId INT NULL,
    tourId INT NULL,
    pageUrl VARCHAR(500),
    userAgent TEXT,
    ipAddress VARCHAR(45),
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_session (sessionId),
    INDEX idx_created (createdAt),
    INDEX idx_tourId (tourId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla tour_views
CREATE TABLE IF NOT EXISTS tour_views (
    viewId INT AUTO_INCREMENT PRIMARY KEY,
    tourId INT NOT NULL,
    userId INT NULL,
    sessionId VARCHAR(255) NOT NULL,
    viewDuration FLOAT DEFAULT 0,
    viewedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tourId) REFERENCES tours(tourId)
);

ALTER TABLE reviews ADD COLUMN hidden BOOLEAN NOT NULL DEFAULT FALSE