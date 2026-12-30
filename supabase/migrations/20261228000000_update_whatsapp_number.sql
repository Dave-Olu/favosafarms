update public.business_settings
set
  phone_secondary = '08073228022',
  whatsapp_phone = '2348073228022'
where whatsapp_phone = '2347068163888'
   or phone_secondary = '+234 813 456 7891';
