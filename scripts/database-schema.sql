-- Base de données SmartCulture
-- Schéma pour MySQL

-- Table des utilisateurs (techniciens, ONG, coopératives, admin)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    telephone VARCHAR(20),
    mot_de_passe VARCHAR(255) NOT NULL,
    role ENUM('admin', 'technicien', 'ong', 'cooperative') NOT NULL,
    statut ENUM('actif', 'inactif') DEFAULT 'actif',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des agriculteurs
CREATE TABLE agriculteurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    telephone VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    langue_preferee ENUM('francais', 'baoule', 'malinke', 'dioula', 'bete') DEFAULT 'francais',
    region VARCHAR(100) NOT NULL,
    ville VARCHAR(100),
    adresse TEXT,
    coordonnees_gps VARCHAR(50),
    culture_principale VARCHAR(100),
    type_sol ENUM('argileux', 'sableux', 'limoneux', 'humifere', 'lateritique'),
    superficie_totale DECIMAL(10,2),
    notes TEXT,
    statut ENUM('actif', 'inactif') DEFAULT 'actif',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Table des parcelles
CREATE TABLE parcelles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    agriculteur_id INT NOT NULL,
    nom VARCHAR(100) NOT NULL,
    superficie DECIMAL(10,2) NOT NULL,
    culture VARCHAR(100) NOT NULL,
    type_sol ENUM('argileux', 'sableux', 'limoneux', 'humifere', 'lateritique'),
    coordonnees_gps VARCHAR(50),
    date_plantation DATE,
    stade_culture ENUM('preparation', 'semis', 'croissance', 'floraison', 'fructification', 'recolte'),
    statut ENUM('active', 'inactive', 'en_repos') DEFAULT 'active',
    notes TEXT,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (agriculteur_id) REFERENCES agriculteurs(id) ON DELETE CASCADE
);

-- Table des capteurs IoT
CREATE TABLE capteurs (
    id VARCHAR(20) PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    type_capteur ENUM('humidite_sol', 'temperature', 'ph', 'conductivite', 'luminosite') NOT NULL,
    parcelle_id INT,
    coordonnees_gps VARCHAR(50),
    statut ENUM('actif', 'hors_ligne', 'maintenance', 'alerte') DEFAULT 'actif',
    niveau_batterie INT DEFAULT 100,
    derniere_mesure TIMESTAMP,
    seuil_min DECIMAL(10,2),
    seuil_max DECIMAL(10,2),
    date_installation DATE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parcelle_id) REFERENCES parcelles(id) ON DELETE SET NULL
);

-- Table des mesures des capteurs
CREATE TABLE mesures_capteurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    capteur_id VARCHAR(20) NOT NULL,
    valeur DECIMAL(10,2) NOT NULL,
    unite VARCHAR(10) NOT NULL,
    timestamp_mesure TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    qualite_signal INT DEFAULT 100,
    FOREIGN KEY (capteur_id) REFERENCES capteurs(id) ON DELETE CASCADE,
    INDEX idx_capteur_timestamp (capteur_id, timestamp_mesure)
);

-- Table des données météorologiques
CREATE TABLE donnees_meteo (
    id INT PRIMARY KEY AUTO_INCREMENT,
    region VARCHAR(100) NOT NULL,
    temperature DECIMAL(5,2),
    humidite INT,
    pression DECIMAL(7,2),
    vitesse_vent DECIMAL(5,2),
    direction_vent VARCHAR(10),
    precipitation DECIMAL(5,2),
    visibilite DECIMAL(5,2),
    condition_meteo VARCHAR(100),
    timestamp_mesure TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_region_timestamp (region, timestamp_mesure)
);

-- Table des conseils agronomiques
CREATE TABLE conseils_agronomiques (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titre VARCHAR(200) NOT NULL,
    contenu TEXT NOT NULL,
    culture VARCHAR(100),
    stade_culture ENUM('preparation', 'semis', 'croissance', 'floraison', 'fructification', 'recolte'),
    type_sol ENUM('argileux', 'sableux', 'limoneux', 'humifere', 'lateritique'),
    langue ENUM('francais', 'baoule', 'malinke', 'dioula', 'bete') DEFAULT 'francais',
    type_contenu ENUM('texte', 'audio', 'video') DEFAULT 'texte',
    fichier_audio VARCHAR(255),
    mots_cles TEXT,
    auteur_id INT,
    nombre_vues INT DEFAULT 0,
    statut ENUM('actif', 'inactif', 'brouillon') DEFAULT 'actif',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (auteur_id) REFERENCES users(id)
);

-- Table des recommandations d'irrigation
CREATE TABLE recommandations_irrigation (
    id INT PRIMARY KEY AUTO_INCREMENT,
    parcelle_id INT NOT NULL,
    type_recommandation ENUM('irrigation_immediate', 'irrigation_programmee', 'arret_irrigation') NOT NULL,
    quantite_eau DECIMAL(10,2),
    duree_minutes INT,
    priorite ENUM('basse', 'moyenne', 'haute', 'critique') DEFAULT 'moyenne',
    raison TEXT,
    statut ENUM('en_attente', 'envoyee', 'appliquee', 'ignoree') DEFAULT 'en_attente',
    date_recommandation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_envoi TIMESTAMP NULL,
    date_application TIMESTAMP NULL,
    FOREIGN KEY (parcelle_id) REFERENCES parcelles(id) ON DELETE CASCADE
);

-- Table des notifications
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titre VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type_notification ENUM('alerte', 'info', 'recommandation', 'urgence') NOT NULL,
    destinataire_type ENUM('agriculteur', 'technicien', 'tous') NOT NULL,
    destinataire_id INT,
    region VARCHAR(100),
    culture VARCHAR(100),
    statut ENUM('en_attente', 'envoyee', 'lue') DEFAULT 'en_attente',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_envoi TIMESTAMP NULL,
    date_lecture TIMESTAMP NULL,
    created_by INT,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Table des conversations chatbot
CREATE TABLE conversations_chatbot (
    id INT PRIMARY KEY AUTO_INCREMENT,
    agriculteur_id INT NOT NULL,
    question TEXT NOT NULL,
    reponse TEXT NOT NULL,
    langue ENUM('francais', 'baoule', 'malinke', 'dioula', 'bete') DEFAULT 'francais',
    satisfaction_score INT,
    timestamp_conversation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (agriculteur_id) REFERENCES agriculteurs(id) ON DELETE CASCADE
);

-- Table des alertes système
CREATE TABLE alertes_systeme (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type_alerte ENUM('capteur_hors_ligne', 'seuil_depasse', 'batterie_faible', 'maintenance_requise') NOT NULL,
    source_id VARCHAR(50) NOT NULL,
    source_type ENUM('capteur', 'parcelle', 'agriculteur') NOT NULL,
    message TEXT NOT NULL,
    severite ENUM('info', 'warning', 'error', 'critical') DEFAULT 'info',
    statut ENUM('nouvelle', 'en_cours', 'resolue', 'ignoree') DEFAULT 'nouvelle',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_resolution TIMESTAMP NULL,
    resolu_par INT,
    FOREIGN KEY (resolu_par) REFERENCES users(id)
);

-- Table des rapports
CREATE TABLE rapports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titre VARCHAR(200) NOT NULL,
    type_rapport ENUM('hebdomadaire', 'mensuel', 'trimestriel', 'personnalise') NOT NULL,
    contenu JSON,
    periode_debut DATE NOT NULL,
    periode_fin DATE NOT NULL,
    region VARCHAR(100),
    culture VARCHAR(100),
    genere_par INT NOT NULL,
    date_generation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (genere_par) REFERENCES users(id)
);

-- Index pour optimiser les performances
CREATE INDEX idx_agriculteurs_region ON agriculteurs(region);
CREATE INDEX idx_parcelles_culture ON parcelles(culture);
CREATE INDEX idx_capteurs_statut ON capteurs(statut);
CREATE INDEX idx_notifications_statut ON notifications(statut);
CREATE INDEX idx_alertes_statut ON alertes_systeme(statut);
