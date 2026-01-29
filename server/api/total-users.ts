import { serverSupabaseClient } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = await serverSupabaseClient(event);

  // Use admin privileges to list all users
  const { data, error } = await client.auth.admin.listUsers({
    page: 1,
    perPage: 1000, // Adjust as needed
  });

  if (error) {
    throw createError({ statusCode: 500, message: error.message });
  }

  return { users: data.users };
});
