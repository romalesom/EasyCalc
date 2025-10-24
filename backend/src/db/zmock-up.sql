-- Fülle die "users" Tabelle
INSERT INTO "companyName"."users" (id, email, role, "createdAt") VALUES
('5416ce66-cb9a-48fc-ad4c-5e39eec18778', 'admin@example.com', 'admin', NOW())
ON CONFLICT (email) DO NOTHING;

INSERT INTO "companyName"."users" (id, email, role, "createdAt") VALUES
('a5b1ebe6-2b90-4a94-b03e-f564ef1e17a5', 'user1@example.com', 'user', NOW())
ON CONFLICT (email) DO NOTHING;

INSERT INTO "companyName"."users" (id, email, role, "createdAt") VALUES
('9c5b45c4-0ca4-481a-8866-68cef3dc0502', 'user2@example.com', 'user', NOW())
ON CONFLICT (email) DO NOTHING;

-- Fülle die "master_data" Tabelle
-- Hier haben wir einen Beispieldatensatz für die globalen Firmenkosten
INSERT INTO "companyName"."master_data" (
    id,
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
    "plannedProfit",
    "createdAt"
) VALUES (
    'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6',
    1500000, 250000, 300000, 150000, 20000,
    100000, 50000, 15000, 20000, 30000,
    40000, 50000, 25000, 15000, 20000,
    10000, 8000, 5000, 400000, NOW()
) ON CONFLICT DO NOTHING;

-- Fülle die "calculation_inputs" Tabelle
-- Hier verweisen wir auf die User, die wir oben eingefügt haben,
-- um die Fremdschlüssel-Validierung zu bestehen.
INSERT INTO "companyName"."calculation_inputs" (
    id,
    "userId",
    "hoursSpent",
    "materialsConsumed",
    "outsourcedServicesAndEquipment",
    "priceEstimate",
    "createdAt"
) VALUES
('7c51fff1-209f-44be-b33f-fe7d68f74369', (SELECT id FROM "companyName"."users" WHERE email = 'admin@example.com'), 160, 80, 45, 550.00, NOW()),
('111e7ff9-b21f-4411-a877-aa0857c1be36', (SELECT id FROM "companyName"."users" WHERE email = 'user1@example.com'), 120, 65, 30, 420.50, NOW()),
('9fe3a6b9-692c-4604-8334-3f9fb60c7fcf', (SELECT id FROM "companyName"."users" WHERE email = 'user2@example.com'), 210, 100, 60, 780.25, NOW());


-- Fülle die "calculation_results" Tabelle
-- Dies sind Beispielergebnisse für die Input-Daten.
INSERT INTO "companyName"."calculation_results" (
    id,
    "calculationId",
    "resultValues",
    "trafficLight",
    score,
    "createdAt"
) VALUES
('3c4c9463-3a7f-4fa3-ab2d-20544e529728', 'd1e2f3g4-h5i6-j7k8-l9m0-n1o2p3q4r5s6', '{"profit_margin": 0.25, "total_cost": 412.50}'::jsonb, 'green', 8.5, NOW()),
('a47d37e2-4aa4-468f-80dd-0c002f4b02c2', 'd2e3f4g5-h6i7-j8k9-l0m1-n2o3p4q5r6s7', '{"profit_margin": 0.15, "total_cost": 357.50}'::jsonb, 'yellow', 6.0, NOW()),
('b7a87681-71ae-4c90-9158-701ff8daf47d', 'd3e4f5g6-h7i8-j9k0-l1m2-n3o4p5q6r7s8', '{"profit_margin": 0.05, "total_cost": 745.75}'::jsonb, 'red', 3.2, NOW());


-- Fülle die "audit_logs" Tabelle
-- Hier werden exemplarische Änderungen an der "master_data" Tabelle geloggt
-- INSERT INTO "companyName"."audit_logs" (
--     id,
--     "entityName",
--     "entityId",
--     "changedBy",
--     "changeType",
--     "oldValue",
--     "newValue",
--     "changedAt"
-- ) VALUES
-- ('644a7bd1-c912-4905-bc71-af2ea02c9a1c', 'master_data', 'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6', 'admin@example.com', 'UPDATE', '{"plannedProfit": 300000}'::jsonb, '{"plannedProfit": 400000}'::jsonb, NOW());
