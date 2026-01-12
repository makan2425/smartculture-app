-- Données d'exemple pour SmartCulture

-- Insertion des utilisateurs
INSERT INTO users (nom, prenom, email, telephone, mot_de_passe, role) VALUES
('Admin', 'Système', 'admin@smartculture.ci', '+225 07 00 00 00 01', '$2b$10$hashedpassword1', 'admin'),
('Kouassi', 'Jean-Baptiste', 'jb.kouassi@smartculture.ci', '+225 07 12 34 56 78', '$2b$10$hashedpassword2', 'technicien'),
('Traoré', 'Aminata', 'a.traore@ong-agri.ci', '+225 05 98 76 54 32', '$2b$10$hashedpassword3', 'ong'),
('Diabaté', 'Fatou', 'f.diabate@coop-coton.ci', '+225 07 87 65 43 21', '$2b$10$hashedpassword4', 'cooperative');

-- Insertion des agriculteurs
INSERT INTO agriculteurs (nom, prenom, telephone, email, langue_preferee, region, ville, culture_principale, type_sol, superficie_totale, created_by) VALUES
('Kouassi', 'Jean-Baptiste', '+225 07 12 34 56 78', 'jb.kouassi@gmail.com', 'francais', 'Abidjan', 'Anyama', 'Cacao', 'humifere', 5.5, 2),
('Traoré', 'Aminata', '+225 05 98 76 54 32', 'a.traore@gmail.com', 'baoule', 'Bouaké', 'Bouaké', 'Café', 'lateritique', 3.2, 2),
('Yao', 'Emmanuel', '+225 01 23 45 67 89', 'e.yao@gmail.com', 'francais', 'Yamoussoukro', 'Yamoussoukro', 'Maïs', 'argileux', 2.1, 2),
('Diabaté', 'Fatou', '+225 07 87 65 43 21', 'f.diabate@gmail.com', 'dioula', 'Korhogo', 'Korhogo', 'Coton', 'sableux', 8.3, 4),
('Bamba', 'Seydou', '+225 09 11 22 33 44', 's.bamba@gmail.com', 'malinke', 'Odienné', 'Odienné', 'Riz', 'limoneux', 4.7, 2);

-- Insertion des parcelles
INSERT INTO parcelles (agriculteur_id, nom, superficie, culture, type_sol, coordonnees_gps, date_plantation, stade_culture) VALUES
(1, 'Parcelle Cacao Nord', 2.5, 'Cacao', 'humifere', '5.3364, -4.0267', '2023-03-15', 'croissance'),
(1, 'Parcelle Cacao Sud', 2.0, 'Cacao', 'humifere', '5.3300, -4.0300', '2023-04-01', 'croissance'),
(1, 'Parcelle Banane', 1.0, 'Banane', 'humifere', '5.3400, -4.0250', '2023-05-10', 'fructification'),
(2, 'Parcelle Café Principal', 2.2, 'Café', 'lateritique', '7.6944, -5.0300', '2023-02-20', 'floraison'),
(2, 'Parcelle Café Secondaire', 1.0, 'Café', 'lateritique', '7.6900, -5.0350', '2023-03-05', 'croissance'),
(3, 'Parcelle Maïs', 2.1, 'Maïs', 'argileux', '6.8167, -5.2833', '2023-06-01', 'croissance'),
(4, 'Parcelle Coton A', 4.0, 'Coton', 'sableux', '9.4581, -5.6306', '2023-05-15', 'floraison'),
(4, 'Parcelle Coton B', 4.3, 'Coton', 'sableux', '9.4600, -5.6350', '2023-05-20', 'floraison'),
(5, 'Parcelle Riz Pluvial', 4.7, 'Riz', 'limoneux', '9.5000, -7.5667', '2023-07-01', 'croissance');

-- Insertion des capteurs
INSERT INTO capteurs (id, nom, type_capteur, parcelle_id, coordonnees_gps, statut, niveau_batterie, seuil_min, seuil_max, date_installation) VALUES
('SENS001', 'Capteur Humidité Cacao Nord', 'humidite_sol', 1, '5.3364, -4.0267', 'actif', 85, 40.0, 80.0, '2023-04-01'),
('SENS002', 'Capteur Température Cacao Nord', 'temperature', 1, '5.3364, -4.0267', 'actif', 92, 20.0, 35.0, '2023-04-01'),
('SENS003', 'Capteur pH Café Principal', 'ph', 4, '7.6944, -5.0300', 'hors_ligne', 23, 5.5, 7.0, '2023-03-01'),
('SENS004', 'Capteur EC Coton A', 'conductivite', 7, '9.4581, -5.6306', 'alerte', 67, 0.5, 2.0, '2023-06-01'),
('SENS005', 'Capteur Humidité Maïs', 'humidite_sol', 6, '6.8167, -5.2833', 'actif', 78, 45.0, 75.0, '2023-06-15');

-- Insertion des mesures récentes
INSERT INTO mesures_capteurs (capteur_id, valeur, unite, timestamp_mesure) VALUES
('SENS001', 65.5, '%', '2024-01-16 14:30:00'),
('SENS001', 64.2, '%', '2024-01-16 13:30:00'),
('SENS001', 66.1, '%', '2024-01-16 12:30:00'),
('SENS002', 28.5, '°C', '2024-01-16 14:25:00'),
('SENS002', 27.8, '°C', '2024-01-16 13:25:00'),
('SENS004', 1.8, 'mS/cm', '2024-01-16 13:45:00'),
('SENS005', 58.3, '%', '2024-01-16 14:15:00');

-- Insertion des données météo
INSERT INTO donnees_meteo (region, temperature, humidite, pression, vitesse_vent, precipitation, condition_meteo, timestamp_mesure) VALUES
('Abidjan', 28.0, 75, 1013.2, 12.5, 0.0, 'Partiellement nuageux', '2024-01-16 14:30:00'),
('Bouaké', 31.0, 68, 1011.8, 8.2, 0.0, 'Ensoleillé', '2024-01-16 14:30:00'),
('Yamoussoukro', 29.0, 82, 1012.5, 15.3, 2.5, 'Pluie légère', '2024-01-16 14:30:00'),
('Korhogo', 33.0, 45, 1010.1, 6.8, 0.0, 'Ensoleillé', '2024-01-16 14:30:00');

-- Insertion des conseils agronomiques
INSERT INTO conseils_agronomiques (titre, contenu, culture, stade_culture, langue, type_contenu, auteur_id) VALUES
('Préparation du sol pour le cacao', 'Pour préparer le sol avant la plantation de cacao, il faut d\'abord défricher la parcelle en conservant quelques arbres d\'ombrage. Ensuite, creuser des trous de 40cm x 40cm x 40cm espacés de 3 mètres. Ajouter du compost ou fumier bien décomposé dans chaque trou.', 'Cacao', 'preparation', 'francais', 'texte', 2),
('Traitement contre les parasites du café', 'Surveillez régulièrement vos plants de café pour détecter la présence de parasites comme le scolyte. En cas d\'infestation, utilisez des traitements biologiques à base de neem ou consultez un technicien pour un traitement adapté.', 'Café', 'croissance', 'francais', 'texte', 2),
('Irrigation optimale pour le maïs', 'Le maïs nécessite un arrosage régulier, surtout pendant la période de croissance. Arrosez tôt le matin ou en fin de journée. La quantité d\'eau doit être de 25-30mm par semaine. Évitez l\'excès d\'eau qui peut provoquer la pourriture des racines.', 'Maïs', 'croissance', 'francais', 'texte', 2),
('Récolte du coton - Bonnes pratiques', 'La récolte du coton doit se faire par temps sec, de préférence le matin après la rosée. Récoltez uniquement les capsules bien ouvertes et blanches. Évitez de mélanger le coton de différentes qualités.', 'Coton', 'recolte', 'francais', 'texte', 4);

-- Insertion des recommandations d'irrigation
INSERT INTO recommandations_irrigation (parcelle_id, type_recommandation, quantite_eau, duree_minutes, priorite, raison, statut) VALUES
(1, 'irrigation_immediate', 25.0, 45, 'haute', 'Niveau d\'humidité du sol en dessous du seuil critique (40%)', 'en_attente'),
(6, 'irrigation_programmee', 30.0, 60, 'moyenne', 'Prévision de temps sec pour les 3 prochains jours', 'envoyee'),
(7, 'arret_irrigation', 0.0, 0, 'basse', 'Prévision de pluie dans les prochaines 24h', 'appliquee');

-- Insertion des notifications
INSERT INTO notifications (titre, message, type_notification, destinataire_type, region, statut, created_by) VALUES
('Alerte sécheresse - Korhogo', 'Période sèche prolongée détectée dans la région de Korhogo. Irrigation recommandée pour les cultures sensibles.', 'alerte', 'tous', 'Korhogo', 'envoyee', 1),
('Prévision de pluie - Yamoussoukro', 'Fortes pluies prévues dans les prochaines 24h dans la région de Yamoussoukro. Protégez vos récoltes.', 'info', 'tous', 'Yamoussoukro', 'envoyee', 1),
('Maintenance capteur requise', 'Le capteur SENS003 est hors ligne depuis plus de 24h. Intervention technique nécessaire.', 'urgence', 'technicien', NULL, 'en_attente', 1);

-- Insertion des alertes système
INSERT INTO alertes_systeme (type_alerte, source_id, source_type, message, severite, statut) VALUES
('capteur_hors_ligne', 'SENS003', 'capteur', 'Capteur pH hors ligne depuis 24h - Parcelle Café Principal', 'error', 'nouvelle'),
('seuil_depasse', 'SENS004', 'capteur', 'Conductivité électrique au-dessus du seuil maximum (2.0 mS/cm)', 'warning', 'nouvelle'),
('batterie_faible', 'SENS003', 'capteur', 'Niveau de batterie critique (23%) - Remplacement nécessaire', 'critical', 'nouvelle');

-- Mise à jour des compteurs de vues pour les conseils
UPDATE conseils_agronomiques SET nombre_vues = 245 WHERE id = 1;
UPDATE conseils_agronomiques SET nombre_vues = 189 WHERE id = 2;
UPDATE conseils_agronomiques SET nombre_vues = 156 WHERE id = 3;
UPDATE conseils_agronomiques SET nombre_vues = 203 WHERE id = 4;
