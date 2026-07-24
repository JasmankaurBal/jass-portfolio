import {
  NextRequest,
  NextResponse,
} from "next/server";

export async function POST(
  request: NextRequest,
) {
  try {
    const body =
      await request.json();

    const {
      name,
      email,
      message,
    } = body;

    if (
      !name ||
      !email ||
      !message
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "All fields are required.",
        },
        {
          status: 400,
        },
      );
    }

    console.log(
      "New portfolio message:",
      {
        name,
        email,
        message,
      },
    );

    return NextResponse.json({
      success: true,
      message:
        "Message received.",
    });
  } catch (error) {
    console.error(
      "Contact API error:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong.",
      },
      {
        status: 500,
      },
    );
  }
}