REVOKE EXECUTE ON FUNCTION public.assign_order_qr_code(text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.get_or_create_order_number(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.assign_order_qr_code(text) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_or_create_order_number(text) TO service_role;