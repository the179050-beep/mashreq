Deno.serve(async (req) => {
  try {
    const { password } = await req.json();
    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    
    if (!adminPassword) {
      return Response.json({ success: false, error: "Admin password not configured" }, { status: 500 });
    }

    if (password === adminPassword) {
      return Response.json({ success: true });
    } else {
      return Response.json({ success: false });
    }
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
});