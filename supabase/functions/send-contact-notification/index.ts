
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactNotificationRequest {
  firstName: string;
  lastName: string;
  company?: string;
  title?: string;
  email: string;
  message: string;
  referralSource?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { firstName, lastName, company, title, email, message, referralSource }: ContactNotificationRequest = await req.json();
    const referralLine = typeof referralSource === "string" &&
      ["LinkedIn", "Friend referral", "Previous attendee", "Google", "LLM search", "Luma"].includes(referralSource)
      ? `<p><strong>How did you find us?</strong> ${referralSource}</p>`
      : "";

    console.log("Sending contact notification for:", firstName, lastName, "from:", email);

    const emailResponse = await resend.emails.send({
      from: "Launch by Lunch <welcome@launchbylunch.co>",
      to: ["karen@launchbylunch.co"],
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
        ${title ? `<p><strong>Title:</strong> ${title}</p>` : ''}
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
          ${message.replace(/\n/g, '<br>')}
        </div>
        <br>
        ${referralLine}
        <p>Please follow up with them at: ${email}</p>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-contact-notification function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
