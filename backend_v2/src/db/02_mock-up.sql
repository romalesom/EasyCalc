-- Setzt den Suchpfad auf das Schema, um die Lesbarkeit zu verbessern
SET search_path TO "companyName";

-- Füllt die 'users'-Tabelle
-- Die Spalten 'id', 'createdAt' und 'updatedAt' werden automatisch generiert
INSERT INTO "users" (email, role) VALUES ('admin@example.com', 'admin');
INSERT INTO "users" (email, role) VALUES ('user@example.com', 'user');

-- Füllt die 'master_data'-Tabelle mit Beispieldaten
-- Die Spalten 'id', 'createdAt' und 'updatedAt' werden automatisch generiert
INSERT INTO "master_data" (
    "salesRevenue",
    "materialCosts",
    "personnelCostsProduction",
    "personnelCostsAdministration",
    "productionHoursCapacity",
    depreciation,
    "roomCosts",
    "insuranceFees",
    "advertisingAndTravelCosts",
    "vehicleCosts",
    "businessTaxes",
    "costOfGoodsSold",
    leasing,
    "itCosts",
    "machineCosts",
    repairs,
    "interestExpenses",
    "otherCosts",
    "plannedProfit"
) VALUES (
    1500000,
    300000,
    500000,
    150000,
    20000,
    50000,
    25000,
    10000,
    12000,
    8000,
    15000,
    350000,
    20000,
    18000,
    22000,
    7000,
    3000,
    9000,
    100000
);
