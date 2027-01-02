update public.about_content
set story_images = '[
  {
    "src": "/Images/story-team.png",
    "alt": "Three Favosa Farms team members in branded uniforms"
  },
  {
    "src": "/Images/story-farmer-chicken.png",
    "alt": "Favosa Farms team member with a broiler chicken"
  },
  {
    "src": "/Images/story-chicken-processing.png",
    "alt": "Farm worker preparing a dressed chicken at the farm"
  }
]'::jsonb
where id = true;
