import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper to get authenticated user
async function getAuthUser(authHeader: string | null) {
  if (!authHeader) return null;
  const token = authHeader.split(' ')[1];
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error) {
    console.log(`Authentication error while getting user: ${error.message}`);
    return null;
  }
  return user;
}

// Health check endpoint
app.get("/make-server-30c6a3bc/health", (c) => {
  return c.json({ status: "ok" });
});

// Auth routes
app.post("/make-server-30c6a3bc/signup", async (c) => {
  try {
    const { email, password, name, dateOfBirth } = await c.req.json();

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, dateOfBirth },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log(`Signup error while creating user: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    // Create user profile in kv store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      dateOfBirth,
      createdAt: new Date().toISOString()
    });

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Signup error in main handler: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// Medication routes
app.get("/make-server-30c6a3bc/medications", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const medications = await kv.getByPrefix(`medication:${user.id}:`);
    return c.json({ medications: medications || [] });
  } catch (error) {
    console.log(`Get medications error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-30c6a3bc/medications", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const medicationData = await c.req.json();
    const medicationId = crypto.randomUUID();
    const medication = {
      id: medicationId,
      userId: user.id,
      ...medicationData,
      createdAt: new Date().toISOString()
    };

    await kv.set(`medication:${user.id}:${medicationId}`, medication);
    return c.json({ success: true, medication });
  } catch (error) {
    console.log(`Create medication error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.put("/make-server-30c6a3bc/medications/:id", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const medicationId = c.req.param('id');
    const updates = await c.req.json();
    const existing = await kv.get(`medication:${user.id}:${medicationId}`);

    if (!existing) {
      return c.json({ error: 'Medication not found' }, 404);
    }

    const medication = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    await kv.set(`medication:${user.id}:${medicationId}`, medication);
    return c.json({ success: true, medication });
  } catch (error) {
    console.log(`Update medication error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.delete("/make-server-30c6a3bc/medications/:id", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const medicationId = c.req.param('id');
    await kv.del(`medication:${user.id}:${medicationId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Delete medication error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// Reminder routes
app.get("/make-server-30c6a3bc/reminders", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const reminders = await kv.getByPrefix(`reminder:${user.id}:`);
    return c.json({ reminders: reminders || [] });
  } catch (error) {
    console.log(`Get reminders error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-30c6a3bc/reminders", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const reminderData = await c.req.json();
    const reminderId = crypto.randomUUID();
    const reminder = {
      id: reminderId,
      userId: user.id,
      ...reminderData,
      createdAt: new Date().toISOString()
    };

    await kv.set(`reminder:${user.id}:${reminderId}`, reminder);
    return c.json({ success: true, reminder });
  } catch (error) {
    console.log(`Create reminder error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.delete("/make-server-30c6a3bc/reminders/:id", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const reminderId = c.req.param('id');
    await kv.del(`reminder:${user.id}:${reminderId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Delete reminder error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// Community routes
app.get("/make-server-30c6a3bc/communities", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { condition, zipCode } = c.req.query();
    let communities = await kv.getByPrefix('community:');

    // Filter by condition and location if provided
    if (condition) {
      communities = communities.filter((c: any) =>
        c.condition.toLowerCase().includes(condition.toLowerCase())
      );
    }

    if (zipCode) {
      communities = communities.filter((c: any) => c.zipCode === zipCode);
    }

    return c.json({ communities: communities || [] });
  } catch (error) {
    console.log(`Get communities error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-30c6a3bc/communities/join", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { communityId } = await c.req.json();
    const membershipId = crypto.randomUUID();

    await kv.set(`membership:${user.id}:${communityId}`, {
      id: membershipId,
      userId: user.id,
      communityId,
      joinedAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log(`Join community error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// Nurse routes
app.get("/make-server-30c6a3bc/nurses", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { insurance } = c.req.query();
    let nurses = await kv.getByPrefix('nurse:');

    // Filter by insurance if provided
    if (insurance) {
      nurses = nurses.filter((n: any) =>
        n.acceptedInsurance.includes(insurance)
      );
    }

    return c.json({ nurses: nurses || [] });
  } catch (error) {
    console.log(`Get nurses error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.post("/make-server-30c6a3bc/appointments", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const appointmentData = await c.req.json();
    const appointmentId = crypto.randomUUID();
    const appointment = {
      id: appointmentId,
      userId: user.id,
      ...appointmentData,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };

    await kv.set(`appointment:${user.id}:${appointmentId}`, appointment);
    return c.json({ success: true, appointment });
  } catch (error) {
    console.log(`Create appointment error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-30c6a3bc/appointments", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const appointments = await kv.getByPrefix(`appointment:${user.id}:`);
    return c.json({ appointments: appointments || [] });
  } catch (error) {
    console.log(`Get appointments error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// AI Chat route (basic responses about medications)
app.post("/make-server-30c6a3bc/chat", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { message } = await c.req.json();

    // Simple keyword-based responses (in production, this would use an AI API)
    let response = "I'm here to help with your medication questions. Please consult with your healthcare provider for medical advice.";

    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes('side effect')) {
      response = "Side effects can vary by medication. Please check the medication information leaflet or speak with your pharmacist or doctor about specific side effects for your medications.";
    } else if (lowerMessage.includes('interaction')) {
      response = "Drug interactions are important to monitor. I recommend discussing all your medications with your pharmacist or doctor to check for potential interactions.";
    } else if (lowerMessage.includes('miss') && lowerMessage.includes('dose')) {
      response = "If you miss a dose, take it as soon as you remember. However, if it's almost time for your next dose, skip the missed dose. Never double up on doses. Always follow your doctor's specific instructions.";
    } else if (lowerMessage.includes('food')) {
      response = "Some medications should be taken with food, while others on an empty stomach. Check your medication label or ask your pharmacist for specific instructions about food interactions.";
    }

    return c.json({ response, timestamp: new Date().toISOString() });
  } catch (error) {
    console.log(`Chat error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

// Medical Records / EHR Integration routes
app.post("/make-server-30c6a3bc/ehr/connect", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const connectionData = await c.req.json();
    const connectionId = crypto.randomUUID();
    const connection = {
      id: connectionId,
      userId: user.id,
      ...connectionData,
      connectedAt: new Date().toISOString(),
      lastSync: new Date().toISOString(),
      status: 'connected'
    };

    await kv.set(`ehr_connection:${user.id}:${connectionId}`, connection);
    return c.json({ success: true, connection });
  } catch (error) {
    console.log(`EHR connection error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.get("/make-server-30c6a3bc/ehr/connections", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const connections = await kv.getByPrefix(`ehr_connection:${user.id}:`);
    return c.json({ connections: connections || [] });
  } catch (error) {
    console.log(`Get EHR connections error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

app.delete("/make-server-30c6a3bc/ehr/connections/:id", async (c) => {
  try {
    const user = await getAuthUser(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const connectionId = c.req.param('id');
    await kv.del(`ehr_connection:${user.id}:${connectionId}`);
    return c.json({ success: true });
  } catch (error) {
    console.log(`Delete EHR connection error: ${error.message}`);
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);