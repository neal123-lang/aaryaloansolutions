import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { fullName, mobile, product, profile, amount, city } = body;

    if (!fullName || !mobile || !product) {
      return Response.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Aarya Loans Website" <${process.env.SMTP_USER}>`,
      to: [
        "info@aaryaloans.com",
        "ajay.hardeniya@gmail.com",
        "aaryaloanssolution@gmail.com",
        "pandeyshweta88988@gmail.com",
        "satya.mishra1984@gmail.com"
      ],
      replyTo: process.env.SMTP_USER,
      subject: `New Loan Enquiry - ${fullName}`,
      text: `
New loan enquiry received from the Aarya Loans website.

Name: ${fullName}
Mobile: ${mobile}
Loan Product: ${product}
Customer Profile: ${profile || "Not provided"}
Required Amount: ${amount || "Not provided"}
City: ${city || "Not provided"}
      `,
      html: `
        <h2>New Loan Enquiry</h2>

        <p>A new enquiry has been submitted through the Aarya Loans website.</p>

        <table cellpadding="8" cellspacing="0" border="1">
          <tr>
            <td><strong>Name</strong></td>
            <td>${fullName}</td>
          </tr>
          <tr>
            <td><strong>Mobile</strong></td>
            <td>${mobile}</td>
          </tr>
          <tr>
            <td><strong>Loan Product</strong></td>
            <td>${product}</td>
          </tr>
          <tr>
            <td><strong>Customer Profile</strong></td>
            <td>${profile || "Not provided"}</td>
          </tr>
          <tr>
            <td><strong>Required Amount</strong></td>
            <td>${amount || "Not provided"}</td>
          </tr>
          <tr>
            <td><strong>City</strong></td>
            <td>${city || "Not provided"}</td>
          </tr>
        </table>
      `,
    });

    return Response.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to submit your enquiry. Please try again.",
      },
      { status: 500 },
    );
  }
}
