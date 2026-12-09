alter table public.about_content
  add column if not exists intro_paragraphs jsonb not null default '[]'::jsonb,
  add column if not exists commitment_title text not null default 'Our Commitment to Healthy Living',
  add column if not exists commitment_subtitle text not null default '',
  add column if not exists commitment_intro_paragraphs jsonb not null default '[]'::jsonb,
  add column if not exists commitment_items jsonb not null default '[]'::jsonb,
  add column if not exists commitment_closing_paragraphs jsonb not null default '[]'::jsonb,
  add column if not exists promise_title text not null default 'The Favosa Promise',
  add column if not exists promise_intro text not null default '',
  add column if not exists promise_points jsonb not null default '[]'::jsonb;

update public.about_content
set hero_title = 'About Favosa Farms',
    hero_subtitle = 'Our story. Our mission.
Our commitment to healthy living.',
    hero_description = 'At Favosa Farms, we believe that the true value of farming is not measured by what leaves the farm but by the lives it nourishes.',
    intro_paragraphs = jsonb_build_array(
      'We believe food should be produced with conscience, livestock should be raised with care, and farming should be conducted with integrity. In a world where food production is increasingly driven by speed and volume, we choose to stand for something greater: doing things the right way, even when the right way demands more.',
      'Favosa Farms is built on the conviction that healthy living begins at the source. Through responsible poultry production, fish farming, animal husbandry, and professional agricultural services, we are committed to delivering value that extends beyond the farm gate.',
      'Our philosophy is simple but uncompromising: People matter. Food matters. How we produce it matters.',
      'We are building more than a farm. We are building a trusted agricultural brand, one that consumers can believe in, farmers can learn from, and future generations can be proud of.',
      'Favosa Farms is our commitment to a better way of farming and a better way of nourishing lives.'
    ),
    story_label = 'Our Story',
    story_title = 'A Vision Born from a Different Way of Thinking',
    story_paragraphs = jsonb_build_array(
      'Favosa Farms began in 2017 with a belief that agriculture could and should be done differently.',
      'We saw farming not merely as a means of production but as a responsibility to the people who depend on what we produce. Every bird raised, every fish harvested, and every agricultural decision carries a responsibility that reaches far beyond the farm.',
      'That understanding became the foundation of Favosa Farms.',
      'Our journey has been shaped by practical experience, continuous learning, and the determination to build an enterprise that stands for quality, transparency, and responsible production.',
      'Today, our ambition reaches beyond raising livestock and cultivating fish. We are developing a brand that champions drug-free farming practices, promotes agricultural knowledge, and encourages a culture of doing things properly.',
      'We envision a future where the Favosa name is recognised in homes, markets, and agricultural communities not simply because of what we produce but because of what we stand for.',
      'Our story is still unfolding. Every step forward is guided by the same principle that inspired our beginning: Do it right. Do it responsibly. Do it for the people.'
    ),
    mission_label = 'Our Mission',
    mission_title = 'To produce wholesome, quality farm products through responsible, drug-free farming practices while empowering farmers with the knowledge, skills, and solutions to build sustainable agricultural enterprises.',
    mission_points = '[]'::jsonb,
    vision_label = 'Our Vision',
    vision_title = 'To become Nigeria''s leading trusted healthy food agricultural brand, a household name recognised for integrity, responsible farming, and a lasting commitment to nourishing lives.',
    commitment_title = 'Our Commitment to Healthy Living',
    commitment_subtitle = 'Because Every Life We Nourish Matters.',
    commitment_intro_paragraphs = jsonb_build_array(
      'At Favosa Farms, healthy living is not a marketing slogan. It is the reason behind our approach to farming.',
      'We understand that food is more than a product. It is part of people''s daily lives, their families, their health, and their future. That understanding places a responsibility on us to produce with care, discipline, and integrity.'
    ),
    commitment_items = jsonb_build_array(
      jsonb_build_object('icon', 'shield', 'title', 'Drug-Free Farming', 'description', 'We champion responsible production practices that avoid routine or unnecessary drug use while maintaining animal health and welfare through proper husbandry, biosecurity, and preventive management.'),
      jsonb_build_object('icon', 'rosette', 'title', 'Food with Integrity', 'description', 'We strive to deliver quality farm products produced under hygienic and responsible conditions.'),
      jsonb_build_object('icon', 'heart', 'title', 'People Before Production', 'description', 'We believe productivity must never come at the expense of the well-being of the people who consume our products.'),
      jsonb_build_object('icon', 'leaf', 'title', 'Responsible Animal Care', 'description', 'We promote proper nutrition, humane handling, and sound management practices throughout our production systems.'),
      jsonb_build_object('icon', 'graduation', 'title', 'A Healthier Future', 'description', 'We continuously seek better ways to farm, reduce waste, improve quality, and contribute positively to the communities we serve.')
    ),
    commitment_closing_paragraphs = jsonb_build_array(
      'We recognise that trust is earned, not claimed. That is why our commitment to healthy living must be reflected in our practices, our products, and the standards we uphold.',
      'At Favosa Farms, we do not simply ask people to trust our food. We work to give them a reason to.'
    ),
    promise_title = 'The Favosa Promise',
    promise_intro = 'We believe the future of agriculture belongs to those who understand that food production is a privilege and a responsibility. Our promise is to remain committed to the principles that define us:',
    promise_points = jsonb_build_array(
      'Integrity in our practices.',
      'Quality in our products.',
      'Responsibility in our production.',
      'Care for the lives we nourish.'
    );
