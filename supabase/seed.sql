-- Seed data for carpenter skill catalogue
insert into public.skills (slug, skill_name, category, description, occupation) values
('furniture-repair', 'Furniture Repair', 'Furniture Repair', 'Repairing damaged wooden furniture, legs, and surfaces.', 'Carpenter'),
('table-assembly', 'Table Assembly', 'Furniture Assembly', 'Assembling knocked-down and custom dining and study tables.', 'Carpenter'),
('chair-assembly', 'Chair Assembly', 'Furniture Assembly', 'Assembling wooden chairs, stools, and seating frames.', 'Carpenter'),
('cupboard-assembly', 'Cupboard Assembly', 'Furniture Assembly', 'Assembling modular cupboard frames and shelving units.', 'Carpenter'),
('chair-repair', 'Chair Repair', 'Furniture Repair', 'Fixing loose joints, cracked rails, and reinforcing chair seats.', 'Carpenter'),
('table-repair', 'Table Repair', 'Furniture Repair', 'Repairing cracked table tops, loose aprons, and unstable legs.', 'Carpenter'),
('wood-cutting', 'Wood Cutting', 'Wood Cutting', 'Cutting timber accurately using handsaws and circular saws.', 'Carpenter'),
('measuring-marking', 'Measuring and Marking', 'Measurement and Marking', 'Accurate dimensional measurement and layout marking on timber.', 'Carpenter'),
('wood-sanding', 'Wood Sanding', 'Wood Finishing', 'Smoothing wooden surfaces with coarse to fine abrasive paper.', 'Carpenter'),
('wood-finishing', 'Wood Finishing', 'Wood Finishing', 'Applying primer, stain, varnish, and polyurethane coats.', 'Carpenter'),
('furniture-installation', 'Furniture Installation', 'Installation', 'Positioning, leveling, and fitting furniture securely on-site.', 'Carpenter'),
('shelf-installation', 'Shelf Installation', 'Installation', 'Mounting wall-mounted floating and bracket-supported shelves.', 'Carpenter'),
('wardrobe-installation', 'Wardrobe Installation', 'Installation', 'Assembling and aligning multi-door wardrobes and slider fittings.', 'Carpenter'),
('custom-woodwork', 'Custom Wood Work', 'Woodworking', 'Creating custom decorative carvings, joinery, and tailored articles.', 'Carpenter')
on conflict (slug) do nothing;
